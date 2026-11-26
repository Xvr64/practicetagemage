"use client";

import React, { useState } from "react";
import { Dialog } from "@/components/Dialog";
import { useDeclic } from "@/context/DeclicProvider";
import { exportUserStateJson } from "@/lib/storage";

export function BackupModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, importBackupText, resetAllProgress } = useDeclic();
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const close = () => {
    setFeedback(null);
    setConfirmReset(false);
    onClose();
  };

  const handleExport = () => {
    const json = exportUserStateJson(state);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `declic-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: "ok", text: "Fichier téléchargé. Importe-le sur un autre appareil pour reprendre." });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = importBackupText(await file.text());
      setFeedback(
        res.ok
          ? { type: "ok", text: "Progression restaurée." }
          : { type: "error", text: res.error },
      );
    } catch {
      setFeedback({ type: "error", text: "Impossible de lire ce fichier." });
    }
    e.target.value = "";
  };

  return (
    <Dialog title="Sauvegarde" onClose={close}>
      <p className="leading-relaxed text-[var(--ink-2)]">
        Ta progression est enregistrée dans ce navigateur :{" "}
        <span className="tabular text-[var(--ink)]">{state.attempts.length}</span> réponse
        {state.attempts.length > 1 ? "s" : ""} et{" "}
        <span className="tabular text-[var(--ink)]">{state.completedExams.length}</span> examen
        {state.completedExams.length > 1 ? "s" : ""}.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={handleExport} className="btn-primary" data-autofocus>
          Exporter
        </button>
        <label className="btn-quiet cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ultra)]">
          Importer un fichier
          <input
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      {feedback ? (
        <p
          role="status"
          className={`mt-4 text-[0.98rem] ${feedback.type === "ok" ? "text-[var(--right)]" : "text-[var(--wrong)]"}`}
        >
          {feedback.text}
        </p>
      ) : null}

      <div className="mt-8 border-t border-[var(--rule)] pt-4 text-[0.95rem]">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="link-quiet min-h-[40px]"
          >
            Effacer la progression sur cet appareil
          </button>
        ) : (
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Tout effacer ? C’est définitif.</span>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
                setFeedback({ type: "ok", text: "Progression effacée." });
              }}
              className="min-h-[40px] font-semibold text-[var(--wrong)]"
            >
              Tout effacer
            </button>
            <button type="button" onClick={() => setConfirmReset(false)} className="link-quiet min-h-[40px]">
              Annuler
            </button>
          </span>
        )}
      </div>
    </Dialog>
  );
}
