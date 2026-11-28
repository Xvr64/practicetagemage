"use client";

import React from "react";
import type {
  CompassPos,
  FillKind,
  ShapeKind,
  SpatialQuestionVisual,
  SpatialTileSpec,
  SpatialTokenType,
} from "@/types/domain";

const INK = "#16181D";
const COBALT = "#2439C8";
const IVORY_SOFT = "#F5F0E4";
const GRID_LINE = "#D5CCB8";

function fillColor(fill?: FillKind): string {
  switch (fill) {
    case "ink":
      return INK;
    case "cobalt":
      return COBALT;
    case "striped":
      return "url(#declic-stripe)";
    default:
      return "#FFFFFF";
  }
}

function renderShape(
  shape: ShapeKind,
  cx: number,
  cy: number,
  r: number,
  fill: FillKind = "none",
  strokeColor: string = INK,
  strokeWidth = 2.2,
  rotation = 0,
) {
  const f = fillColor(fill);
  const transform = rotation ? `rotate(${rotation} ${cx} ${cy})` : undefined;

  switch (shape) {
    case "circle":
      return (
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={f}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
      );
    case "square":
      return (
        <rect
          x={cx - r}
          y={cy - r}
          width={r * 2}
          height={r * 2}
          rx={2}
          fill={f}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          transform={transform}
        />
      );
    case "diamond": {
      const pts = `${cx},${cy - r * 1.1} ${cx + r * 1.1},${cy} ${cx},${cy + r * 1.1} ${cx - r * 1.1},${cy}`;
      return (
        <polygon
          points={pts}
          fill={f}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case "triangle": {
      const h = r * 1.05;
      const w = r * 1.12;
      const pts = `${cx},${cy - h} ${cx + w},${cy + h * 0.85} ${cx - w},${cy + h * 0.85}`;
      return (
        <polygon
          points={pts}
          fill={f}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case "hexagon": {
      const coords = Array.from({ length: 6 }, (_, i) => {
        const angle = ((60 * i - 30) * Math.PI) / 180;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
      }).join(" ");
      return (
        <polygon
          points={coords}
          fill={f}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
  }
}

function compassPoint(pos: CompassPos, cx: number, cy: number, dist: number) {
  const map: Record<CompassPos, number> = {
    N: -90,
    NE: -45,
    E: 0,
    SE: 45,
    S: 90,
    SW: 135,
    W: 180,
    NW: -135,
  };
  const rad = (map[pos] * Math.PI) / 180;
  return {
    x: cx + dist * Math.cos(rad),
    y: cy + dist * Math.sin(rad),
  };
}

function dialPoint(pos: number, cx: number, cy: number, dist: number) {
  const rad = ((pos * 45 - 90) * Math.PI) / 180;
  return {
    x: cx + dist * Math.cos(rad),
    y: cy + dist * Math.sin(rad),
  };
}

function renderGridToken(
  token: SpatialTokenType,
  cx: number,
  cy: number,
  key: string,
) {
  switch (token) {
    case "dot-ink":
      return <circle key={key} cx={cx} cy={cy} r={6.5} fill={INK} />;
    case "dot-cobalt":
      return <circle key={key} cx={cx} cy={cy} r={6.8} fill={COBALT} />;
    case "dot-hollow":
      return (
        <circle
          key={key}
          cx={cx}
          cy={cy}
          r={6}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth={2.2}
        />
      );
    case "square-ink":
      return (
        <rect
          key={key}
          x={cx - 6}
          y={cy - 6}
          width={12}
          height={12}
          rx={1.5}
          fill={INK}
        />
      );
    case "square-cobalt":
      return (
        <rect
          key={key}
          x={cx - 6}
          y={cy - 6}
          width={12}
          height={12}
          rx={1.5}
          fill={COBALT}
        />
      );
    case "triangle-ink":
      return (
        <polygon
          key={key}
          points={`${cx},${cy - 6.5} ${cx + 6.8},${cy + 5.5} ${cx - 6.8},${cy + 5.5}`}
          fill={INK}
        />
      );
    case "cross-ink":
      return (
        <g key={key} stroke={INK} strokeWidth={2.4} strokeLinecap="round">
          <line x1={cx - 5.5} y1={cy - 5.5} x2={cx + 5.5} y2={cy + 5.5} />
          <line x1={cx + 5.5} y1={cy - 5.5} x2={cx - 5.5} y2={cy + 5.5} />
        </g>
      );
  }
}

function renderPips(
  count: number,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  if (count <= 0) return null;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const dx = w * 0.26;
  const dy = h * 0.27;
  const wide = w >= h;
  const presets: Record<number, Array<[number, number]>> = {
    1: [[cx, cy]],
    2: [
      [cx - dx, cy - dy],
      [cx + dx, cy + dy],
    ],
    3: [
      [cx - dx, cy - dy],
      [cx, cy],
      [cx + dx, cy + dy],
    ],
    4: [
      [cx - dx, cy - dy],
      [cx + dx, cy - dy],
      [cx - dx, cy + dy],
      [cx + dx, cy + dy],
    ],
    5: [
      [cx - dx, cy - dy],
      [cx + dx, cy - dy],
      [cx, cy],
      [cx - dx, cy + dy],
      [cx + dx, cy + dy],
    ],
    6: wide
      ? [
          [cx - dx, cy - dy],
          [cx, cy - dy],
          [cx + dx, cy - dy],
          [cx - dx, cy + dy],
          [cx, cy + dy],
          [cx + dx, cy + dy],
        ]
      : [
          [cx - dx, cy - dy],
          [cx + dx, cy - dy],
          [cx - dx, cy],
          [cx + dx, cy],
          [cx - dx, cy + dy],
          [cx + dx, cy + dy],
        ],
  };
  const coords = presets[Math.min(6, count)] ?? presets[1];
  return coords.map(([px, py], i) => (
    <circle key={i} cx={px} cy={py} r={count === 6 ? 3.2 : 3.6} fill={color} />
  ));
}

export function SpatialTile({
  spec,
  size = 84,
  className = "",
}: {
  spec: SpatialTileSpec;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 88 88"
      width={size}
      height={size}
      role="img"
      aria-label={spec.ariaLabel}
      className={`shrink-0 select-none ${className}`}
    >
      <defs>
        <pattern
          id="declic-stripe"
          width="6"
          height="6"
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="2" />
        </pattern>
      </defs>

      <rect
        x={2}
        y={2}
        width={84}
        height={84}
        rx={10}
        fill="#FFFFFF"
        stroke="#D8CFBC"
        strokeWidth={1.6}
      />

      {spec.kind === "grid3x3" ? (
        <g>
          <rect
            x={11}
            y={11}
            width={66}
            height={66}
            rx={4}
            fill={IVORY_SOFT}
            stroke={INK}
            strokeWidth={1.6}
          />
          <line x1={33} y1={11} x2={33} y2={77} stroke={GRID_LINE} strokeWidth={1.2} />
          <line x1={55} y1={11} x2={55} y2={77} stroke={GRID_LINE} strokeWidth={1.2} />
          <line x1={11} y1={33} x2={77} y2={33} stroke={GRID_LINE} strokeWidth={1.2} />
          <line x1={11} y1={55} x2={77} y2={55} stroke={GRID_LINE} strokeWidth={1.2} />
          {spec.cells.map((cell, idx) =>
            renderGridToken(
              cell.token,
              22 + cell.col * 22,
              22 + cell.row * 22,
              `${cell.row}-${cell.col}-${idx}`,
            ),
          )}
        </g>
      ) : null}

      {spec.kind === "clockDial" ? (
        <g>
          <circle
            cx={44}
            cy={44}
            r={31}
            fill={IVORY_SOFT}
            stroke={INK}
            strokeWidth={1.8}
          />
          {typeof spec.shadedSector === "number" ? (() => {
            const startDeg = spec.shadedSector * 45 - 112.5;
            const endDeg = startDeg + 45;
            const sRad = (startDeg * Math.PI) / 180;
            const eRad = (endDeg * Math.PI) / 180;
            const x1 = 44 + 30.2 * Math.cos(sRad);
            const y1 = 44 + 30.2 * Math.sin(sRad);
            const x2 = 44 + 30.2 * Math.cos(eRad);
            const y2 = 44 + 30.2 * Math.sin(eRad);
            return (
              <path
                d={`M 44 44 L ${x1.toFixed(1)} ${y1.toFixed(1)} A 30.2 30.2 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
                fill="rgba(27, 77, 255, 0.24)"
                stroke={COBALT}
                strokeWidth={1.2}
              />
            );
          })() : null}

          {Array.from({ length: 8 }, (_, i) => {
            const pOuter = dialPoint(i, 44, 44, 30);
            const pInner = dialPoint(i, 44, 44, i % 2 === 0 ? 24.5 : 26.5);
            return (
              <line
                key={i}
                x1={pInner.x}
                y1={pInner.y}
                x2={pOuter.x}
                y2={pOuter.y}
                stroke="#8A8478"
                strokeWidth={i % 2 === 0 ? 1.8 : 1.1}
              />
            );
          })}

          {(() => {
            const tip = dialPoint(spec.primaryPos, 44, 44, 23.5);
            return (
              <g>
                <line
                  x1={44}
                  y1={44}
                  x2={tip.x}
                  y2={tip.y}
                  stroke={INK}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <circle cx={tip.x} cy={tip.y} r={3.2} fill={INK} />
              </g>
            );
          })()}

          {typeof spec.secondaryPos === "number" ? (() => {
            const tip = dialPoint(spec.secondaryPos, 44, 44, 17);
            return (
              <line
                x1={44}
                y1={44}
                x2={tip.x}
                y2={tip.y}
                stroke={COBALT}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            );
          })() : null}

          <circle
            cx={44}
            cy={44}
            r={6.2}
            fill={
              spec.centerFill === "cobalt"
                ? COBALT
                : spec.centerFill === "ink"
                  ? INK
                  : "#FFFFFF"
            }
            stroke={INK}
            strokeWidth={1.8}
          />
        </g>
      ) : null}

      {spec.kind === "nestedShape" ? (() => {
        const hasBars = Boolean(spec.barCount);
        const cy = hasBars ? 34 : 44;
        const outerR = hasBars ? 17 : 21;
        const innerR = hasBars ? 7.8 : 9.5;
        const satDist = hasBars ? 23.5 : 30;
        const satR = hasBars ? 4.2 : 4.8;
        return (
        <g>
          {renderShape(
            spec.outer,
            44,
            cy,
            outerR,
            spec.outerFill ?? "none",
            INK,
            2.2,
            spec.outerRotation ?? 0,
          )}
          {spec.inner && spec.inner !== "dot"
            ? renderShape(
                spec.inner,
                44,
                cy,
                innerR,
                spec.innerFill ?? "none",
                spec.outerFill === "cobalt" || spec.outerFill === "ink"
                  ? "#FFFFFF"
                  : INK,
                1.9,
              )
            : null}
          {spec.inner === "dot" ? (
            <circle
              cx={44}
              cy={cy}
              r={4.5}
              fill={spec.innerFill === "cobalt" ? COBALT : INK}
            />
          ) : null}
          {spec.satellite ? (() => {
            const pt = compassPoint(spec.satellite, 44, cy, satDist);
            return (
              <circle
                cx={pt.x}
                cy={pt.y}
                r={satR}
                fill={spec.satelliteColor === "cobalt" ? COBALT : INK}
              />
            );
          })() : null}
          {spec.barCount ? (
            <g>
              {Array.from({ length: spec.barCount }, (_, idx) => {
                const spacing = 8;
                const startX = 44 - ((spec.barCount! - 1) * spacing) / 2;
                const x = startX + idx * spacing;
                return (
                  <line
                    key={idx}
                    x1={x}
                    y1={73}
                    x2={x}
                    y2={81}
                    stroke={INK}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          ) : null}
        </g>
        );
      })() : null}

      {spec.kind === "splitTile" ? (
        spec.orientation === "vertical" ? (
          <g>
            <rect
              x={22}
              y={10}
              width={44}
              height={68}
              rx={7}
              fill={IVORY_SOFT}
              stroke={INK}
              strokeWidth={1.8}
            />
            <line x1={22} y1={44} x2={66} y2={44} stroke={INK} strokeWidth={1.6} />
            {spec.first.shape === "dots"
              ? renderPips(
                  spec.first.count ?? 1,
                  22,
                  10,
                  44,
                  34,
                  spec.first.fill === "cobalt" ? COBALT : INK,
                )
              : null}
            {spec.second.shape === "dots"
              ? renderPips(
                  spec.second.count ?? 1,
                  22,
                  44,
                  44,
                  34,
                  spec.second.fill === "cobalt" ? COBALT : INK,
                )
              : null}
          </g>
        ) : (
          <g>
            <rect
              x={10}
              y={22}
              width={68}
              height={44}
              rx={7}
              fill={IVORY_SOFT}
              stroke={INK}
              strokeWidth={1.8}
            />
            <line x1={44} y1={22} x2={44} y2={66} stroke={INK} strokeWidth={1.6} />
            {spec.first.shape === "dots"
              ? renderPips(
                  spec.first.count ?? 1,
                  10,
                  22,
                  34,
                  44,
                  spec.first.fill === "cobalt" ? COBALT : INK,
                )
              : null}
            {spec.second.shape === "dots"
              ? renderPips(
                  spec.second.count ?? 1,
                  44,
                  22,
                  34,
                  44,
                  spec.second.fill === "cobalt" ? COBALT : INK,
                )
              : null}
          </g>
        )
      ) : null}
    </svg>
  );
}

export function SpatialPromptDisplay({
  visual,
}: {
  visual: SpatialQuestionVisual;
}) {
  if (visual.layout === "matrix2x2") {
    return (
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-stone)]/60 p-4">
        <div className="mx-auto grid max-w-[230px] grid-cols-2 items-center justify-items-center gap-3">
          {visual.promptTiles.map((tile, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <span className="font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)]">
                {idx + 1}
              </span>
              <SpatialTile spec={tile} size={88} />
            </div>
          ))}
          <div className="flex flex-col items-center gap-1">
            <span className="font-mono-tabular text-[11px] font-semibold text-[var(--cobalt)]">
              ?
            </span>
            <div
              className="flex h-[88px] w-[88px] items-center justify-center rounded-[10px] border-2 border-dashed border-[var(--cobalt)] bg-[var(--cobalt-soft)]/60 font-display text-2xl font-bold text-[var(--cobalt)]"
              aria-label="Case manquante à trouver"
            >
              ?
            </div>
          </div>
        </div>
        {visual.caption ? (
          <p className="mt-3 text-center text-xs text-[var(--ink-muted)]">
            {visual.caption}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-stone)]/60 p-3 sm:p-4">
      <div className="grid grid-cols-4 items-center justify-items-center gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
        {visual.promptTiles.map((tile, idx) => (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono-tabular text-[10px] font-medium text-[var(--ink-muted)]">
                {idx + 1}
              </span>
              <SpatialTile
                spec={tile}
                size={76}
                className="h-[68px] w-[68px] sm:h-[84px] sm:w-[84px]"
              />
            </div>
            <span
              className="hidden font-mono-tabular text-sm text-[var(--ink-muted)] sm:inline"
              aria-hidden="true"
            >
              →
            </span>
          </React.Fragment>
        ))}
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tabular text-[10px] font-semibold text-[var(--cobalt)]">
            4
          </span>
          <div
            className="flex h-[68px] w-[68px] items-center justify-center rounded-[10px] border-2 border-dashed border-[var(--cobalt)] bg-[var(--cobalt-soft)]/60 font-display text-2xl font-bold text-[var(--cobalt)] sm:h-[84px] sm:w-[84px]"
            aria-label="Figure manquante à compléter"
          >
            ?
          </div>
        </div>
      </div>
      {visual.caption ? (
        <p className="mt-2.5 text-center text-xs text-[var(--ink-muted)]">
          {visual.caption}
        </p>
      ) : null}
    </div>
  );
}
