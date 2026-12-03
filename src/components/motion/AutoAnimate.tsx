"use client";

import React from "react";
import type { AutoAnimateOptions } from "@formkit/auto-animate";
import { useAutoAnimate } from "@/lib/useAutoAnimate";

type AutoAnimateTag = "div" | "ul" | "ol" | "li" | "section";

export interface AutoAnimateProps extends React.HTMLAttributes<HTMLElement> {
  as?: AutoAnimateTag;
  options?: Partial<AutoAnimateOptions>;
  children: React.ReactNode;
}

export function AutoAnimate({
  as = "div",
  options,
  children,
  ...rest
}: AutoAnimateProps) {
  const ref = useAutoAnimate<HTMLElement>(options);
  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<never>} {...rest}>
      {children}
    </Tag>
  );
}
