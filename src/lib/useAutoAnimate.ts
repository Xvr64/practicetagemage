"use client";

import { useCallback, useRef } from "react";
import autoAnimate, { type AutoAnimateOptions } from "@formkit/auto-animate";

const initialized = new WeakSet<HTMLElement>();

const DEFAULT_OPTIONS: Partial<AutoAnimateOptions> = {
  duration: 220,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

export function useAutoAnimate<T extends HTMLElement = HTMLElement>(
  options?: Partial<AutoAnimateOptions>,
) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  return useCallback((el: T | null) => {
    if (!el || initialized.has(el)) return;
    initialized.add(el);
    autoAnimate(el, { ...DEFAULT_OPTIONS, ...optionsRef.current });
  }, []);
}
