// Mini pilote CDP : lance Chrome headless (profil temporaire) et exécute un scénario.
// Usage : node cdp.mjs scenario.mjs
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9333 + Math.floor(Math.random() * 200);
const profile = mkdtempSync(join(tmpdir(), "declic-cdp-"));
const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--hide-scrollbars",
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("Chrome ne répond pas");
}

const ws = new WebSocket(await getWsUrl());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
  } else if (msg.method) {
    for (const l of listeners) l(msg);
  }
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
const consoleErrors = [];
listeners.push((m) => {
  if (m.method === "Runtime.exceptionThrown") consoleErrors.push(m.params.exceptionDetails.text + " " + (m.params.exceptionDetails.exception?.description ?? ""));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consoleErrors.push(m.params.args.map((a) => a.value ?? a.description).join(" "));
});

const api = {
  sleep,
  send,
  async viewport(width, height, mobile = false, scale = 2) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile });
    await send("Emulation.setTouchEmulationEnabled", { enabled: mobile });
  },
  async reducedMotion(on) {
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: on ? "reduce" : "no-preference" }] });
  },
  async goto(url) {
    const loaded = new Promise((r) => {
      const l = (m) => {
        if (m.method === "Page.loadEventFired") {
          listeners.splice(listeners.indexOf(l), 1);
          r();
        }
      };
      listeners.push(l);
    });
    await send("Page.navigate", { url });
    await loaded;
    await sleep(900);
  },
  async eval(expression) {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description ?? ""));
    return r.result.value;
  },
  async click(selectorOrText) {
    const ok = await api.eval(`(() => {
      const q = ${JSON.stringify(selectorOrText)};
      let el = null;
      try { el = document.querySelector(q); } catch {}
      if (!el) el = [...document.querySelectorAll('button, a, summary, label, [role=radio]')].find(e => (e.getAttribute('aria-label')||'').trim() === q || e.textContent.trim() === q || e.textContent.trim().startsWith(q));
      if (!el) return false;
      el.scrollIntoView({block:'center'});
      el.click();
      return true;
    })()`);
    if (!ok) throw new Error("Élément introuvable : " + selectorOrText);
    await sleep(350);
  },
  async key(key, code = key, keyCode = 0) {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: keyCode, text: key.length === 1 ? key : key === "Enter" ? "\r" : undefined });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: keyCode });
    await sleep(200);
  },
  async shot(path, { fullPage = false } = {}) {
    let clip;
    if (fullPage) {
      const m = await send("Page.getLayoutMetrics");
      clip = { x: 0, y: 0, width: m.cssContentSize.width, height: m.cssContentSize.height, scale: 1 };
    }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: fullPage, ...(clip ? { clip } : {}) });
    writeFileSync(path, Buffer.from(r.data, "base64"));
    console.log("capture:", path);
  },
  consoleErrors,
};

try {
  const scenario = await import(pathToFileURL(resolve(process.argv[2])).href);
  await scenario.default(api);
  if (consoleErrors.length) console.log("ERREURS CONSOLE:\n" + consoleErrors.join("\n"));
} catch (e) {
  console.error("ÉCHEC:", e.message);
  process.exitCode = 1;
} finally {
  ws.close();
  chrome.kill();
}
