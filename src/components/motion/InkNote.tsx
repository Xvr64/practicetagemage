"use client";

import React, { useEffect, useRef } from "react";
import { annotate } from "rough-notation";

export type InkNoteType =
  | "underline"
  | "box"
  | "circle"
  | "highlight"
  | "strike-through"
  | "crossed-off"
  | "bracket";

export type InkNoteTone = "ultra" | "right" | "wrong" | "highlight";

const TONE_COLORS: Record<InkNoteTone, string> = {
  ultra: "#2439c8",
  right: "#1d7449",
  wrong: "#b23a22",
  highlight: "rgba(36, 57, 200, 0.14)",
};

export interface InkNoteProps {
  type?: InkNoteType;
  tone?: InkNoteTone;
  color?: string;
  show?: boolean;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  padding?: number | [number, number] | [number, number, number, number];
  multiline?: boolean;
  iterations?: number;
  as?: "span" | "mark";
  className?: string;
  children: React.ReactNode;
}

export function InkNote({
  type = "underline",
  tone = "ultra",
  color,
  show = true,
  delay = 320,
  duration = 520,
  strokeWidth = 2,
  padding = [1, 3],
  multiline,
  iterations,
  as = "span",
  className,
  children,
}: InkNoteProps) {
  const ref = useRef<HTMLElement>(null);
  const resolvedColor = color ?? TONE_COLORS[tone];
  const resolvedMultiline = multiline ?? (type === "highlight" || type === "underline");
  const resolvedIterations = iterations ?? (type === "highlight" ? 1 : 2);

  useEffect(() => {
    const el = ref.current;
    if (!el || !show || typeof window === "undefined") return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const annotation = annotate(el, {
      type,
      color: resolvedColor,
      animate: !reducedMotion,
      animationDuration: duration,
      strokeWidth,
      padding,
      multiline: resolvedMultiline,
      iterations: resolvedIterations,
    });

    let timer: number | undefined;
    if (reducedMotion || delay <= 0) {
      annotation.show();
    } else {
      timer = window.setTimeout(() => {
        annotation.show();
      }, delay);
    }

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      annotation.remove();
    };
  }, [
    show,
    type,
    resolvedColor,
    delay,
    duration,
    strokeWidth,
    padding,
    resolvedMultiline,
    resolvedIterations,
  ]);

  const needsInlineBlock =
    !resolvedMultiline && (type === "circle" || type === "box");
  const combinedClassName = [needsInlineBlock ? "inline-block" : "", className ?? ""]
    .filter(Boolean)
    .join(" ") || undefined;

  const Tag = as;
  return (
    <Tag
      ref={ref as React.Ref<HTMLSpanElement & HTMLElement>}
      className={combinedClassName}
    >
      {children}
    </Tag>
  );
}
