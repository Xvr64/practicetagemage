"use client";

import React, { useEffect, useState } from "react";
import NumberFlow, { NumberFlowGroup, type Format } from "@number-flow/react";

export interface AnimatedNumberProps {
  value: number;
  animateOnMount?: boolean;
  format?: Format;
  prefix?: string;
  suffix?: string;
  trend?: number | ((oldValue: number, value: number) => number);
  className?: string;
}

export function AnimatedNumber({
  value,
  animateOnMount = false,
  format,
  prefix,
  suffix,
  trend,
  className,
}: AnimatedNumberProps) {
  const [displayed, setDisplayed] = useState(() => (animateOnMount ? 0 : value));

  useEffect(() => {
    if (!animateOnMount) return;
    const raf = window.requestAnimationFrame(() => {
      setDisplayed(value);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [value, animateOnMount]);

  return (
    <NumberFlow
      value={animateOnMount ? displayed : value}
      format={format}
      prefix={prefix}
      suffix={suffix}
      trend={trend}
      respectMotionPreference
      className={className}
    />
  );
}

export interface AnimatedClockProps {
  totalSeconds: number;
  trend?: -1 | 1;
  className?: string;
}

export function AnimatedClock({
  totalSeconds,
  trend = -1,
  className,
}: AnimatedClockProps) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;

  return (
    <NumberFlowGroup>
      <span className={`inline-flex items-baseline ${className ?? ""}`}>
        <NumberFlow
          value={minutes}
          format={{ minimumIntegerDigits: 2 }}
          trend={trend}
          respectMotionPreference
        />
        <span aria-hidden="true">:</span>
        <NumberFlow
          value={seconds}
          format={{ minimumIntegerDigits: 2 }}
          digits={{ 1: { max: 5 } }}
          trend={trend}
          respectMotionPreference
        />
      </span>
    </NumberFlowGroup>
  );
}
