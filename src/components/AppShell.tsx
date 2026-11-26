"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import { BackupModal } from "@/components/BackupModal";
import { useDeclic } from "@/context/DeclicProvider";
import { OFFICIAL_FORMAT_VERIFIED_DATE } from "@/data/official-format";

const NAV_ITEMS = [
  { href: "/", label: "Libre" },
  { href: "/parcours", label: "Parcours" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/examen", label: "Examen" },
  { href: "/erreurs", label: "Erreurs" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function SecondaryMenu({ onOpenBackup }: { onOpenBackup: () => void }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const firstItem = panelRef.current?.querySelector<HTMLElement>("button, a");
    firstItem?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (
        !panelRef.current?.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="menu-secondaire"
        aria-label="Plus d’options"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-2)] hover:bg-[var(--paper-deep)] hover:text-[var(--ink)]"
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
      </button>
      {open ? (
        <div
          ref={panelRef}
          id="menu-secondaire"
          className="settle absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-[var(--rule)] bg-[var(--paper-raised)] p-2 shadow-[0_12px_32px_-12px_rgba(23,24,28,0.25)]"
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenBackup();
            }}
            className="flex w-full flex-col items-start rounded-lg px-3 py-2.5 text-left hover:bg-[var(--paper-deep)]"
          >
            <span className="font-semibold">Sauvegarde</span>
            <span className="text-sm text-[var(--ink-2)]">
              Exporter ou importer ta progression
            </span>
          </button>
          <p className="border-t border-[var(--rule)] px-3 pb-1 pt-2.5 text-xs leading-relaxed text-[var(--ink-3)]">
            Outil indépendant, non affilié à la FNEGE. Format du TAGE MAGE vérifié
            le {OFFICIAL_FORMAT_VERIFIED_DATE}.
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, hydrated } = useDeclic();
  const [backupOpen, setBackupOpen] = useState(false);

  const focusMode =
    pathname.startsWith("/session") ||
    (pathname.startsWith("/examen") && hydrated && Boolean(state.activeExam));
  const isFeedPage = pathname === "/";

  return (
    <div
      className={
        isFeedPage
          ? "flex h-[100dvh] flex-col overflow-hidden"
          : "flex min-h-screen flex-col"
      }
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-[var(--ink)] focus:px-3 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>

      {!focusMode ? (
        <header className="shrink-0 border-b border-[var(--rule)]">
          <div className="mx-auto flex h-12 max-w-[72rem] items-center justify-between gap-4 px-4 sm:h-16 sm:px-8">
            <Link
              href="/"
              className="font-display text-[1.3rem] font-bold tracking-tight sm:text-[1.45rem]"
            >
              Déclic
            </Link>

            <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-lg px-3 py-2 text-[0.98rem] font-medium transition-colors ${
                      active
                        ? "text-[var(--ink)] after:absolute after:inset-x-3 after:-bottom-[13px] after:h-[2px] after:bg-[var(--ultra)]"
                        : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
              <span className="ml-2">
                <SecondaryMenu onOpenBackup={() => setBackupOpen(true)} />
              </span>
            </nav>

            <div className="md:hidden">
              <SecondaryMenu onOpenBackup={() => setBackupOpen(true)} />
            </div>
          </div>
        </header>
      ) : null}

      <main
        id="contenu"
        className={
          isFeedPage
            ? "relative flex-1 min-h-0 overflow-hidden"
            : `flex-1 ${!focusMode ? "pb-20 md:pb-16" : ""}`
        }
      >
        {children}
      </main>

      {!focusMode ? (
        <nav
          aria-label="Navigation"
          className={
            isFeedPage
              ? "shrink-0 z-40 border-t border-[var(--rule)] bg-[var(--paper)]/95 backdrop-blur md:hidden"
              : "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--rule)] bg-[var(--paper)]/95 backdrop-blur md:hidden"
          }
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="grid h-12 grid-cols-5">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center justify-center px-1 text-[0.82rem] font-medium ${
                    active
                      ? "text-[var(--ink)] before:absolute before:inset-x-3 before:top-0 before:h-[2px] before:bg-[var(--ultra)]"
                      : "text-[var(--ink-2)]"
                  }`}
                >
                  <span className="truncate">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </div>
  );
}
