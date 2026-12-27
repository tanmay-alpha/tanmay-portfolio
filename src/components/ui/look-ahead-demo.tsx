"use client";

import { useState } from "react";

type Candle = { open: number; high: number; low: number; close: number };

// Made-up prices: the point is where the fill happens, not the return.
const CANDLES: ReadonlyArray<Candle> = [
  { open: 101, high: 102.5, low: 99.8, close: 100.2 },
  { open: 100.2, high: 101.4, low: 98.9, close: 99.4 },
  { open: 99.4, high: 101, low: 98.6, close: 100.6 },
  { open: 100.6, high: 102, low: 99.9, close: 101.2 },
  { open: 101, high: 106.4, low: 100.7, close: 105.8 },
  { open: 106.2, high: 107.6, low: 104.9, close: 105.4 },
  { open: 105.4, high: 108.1, low: 104.8, close: 107.5 },
  { open: 107.5, high: 109.2, low: 106.6, close: 108.6 },
  { open: 108.6, high: 110.4, low: 107.9, close: 109.8 },
];
const TRIGGER = 103;
const SIGNAL_BAR = 4;
const EXIT_PRICE = 109.8;

const MODES = {
  peek: {
    label: "With look-ahead",
    fillBar: SIGNAL_BAR,
    note: "Buys at the open of the same bar whose close gave the signal. That price was gone before the signal existed.",
  },
  honest: {
    label: "How MAET fills",
    fillBar: SIGNAL_BAR + 1,
    note: "The signal is only known once its bar closes, so the fill waits for the next bar's open.",
  },
} as const;

type Mode = keyof typeof MODES;

const WIDTH = 440;
const HEIGHT = 250;
const STEP = WIDTH / CANDLES.length;
const x = (bar: number) => STEP * bar + STEP / 2;
const y = (price: number) => 222 - ((price - 98) / 13) * 200;

export function LookAheadDemo() {
  const [mode, setMode] = useState<Mode>("peek");
  const { fillBar, note } = MODES[mode];
  const fillPrice = CANDLES[fillBar]?.open ?? 0;
  const gain = ((EXIT_PRICE - fillPrice) / fillPrice) * 100;

  return (
    <figure className="visual p-5 sm:p-7">
      <div
        role="group"
        aria-label="Fill rule"
        className="inline-flex flex-wrap gap-1 rounded-lg bg-surface-2 p-1"
      >
        {(Object.keys(MODES) as Mode[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className="segment"
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="mt-6 h-auto w-full"
        role="img"
        aria-label={`Nine price bars. Bar five closes above the trigger. The trade fills at the open of bar ${fillBar + 1}.`}
      >
        <rect
          x={STEP * SIGNAL_BAR}
          y={0}
          width={STEP}
          height={HEIGHT - 22}
          fill="var(--surface-2)"
        />
        <line
          x1={0}
          x2={WIDTH}
          y1={y(TRIGGER)}
          y2={y(TRIGGER)}
          stroke="var(--text-3)"
          strokeDasharray="3 5"
        />
        <text
          x={0}
          y={y(TRIGGER) - 7}
          className="text-[17px] sm:text-[13px]"
          fill="var(--text-3)"
        >
          Buy if close is above
        </text>
        {CANDLES.map((candle, bar) => {
          const rising = candle.close >= candle.open;
          const top = y(Math.max(candle.open, candle.close));
          return (
            <g key={bar} stroke="var(--text-2)" strokeWidth={1.5}>
              <line x1={x(bar)} x2={x(bar)} y1={y(candle.high)} y2={y(candle.low)} />
              <rect
                x={x(bar) - 9}
                y={top}
                width={18}
                height={Math.max(2, y(Math.min(candle.open, candle.close)) - top)}
                fill={rising ? "var(--text-2)" : "var(--surface)"}
              />
            </g>
          );
        })}
        <g
          style={{
            transform: `translate(${x(fillBar)}px, ${y(fillPrice)}px)`,
            transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <line x1={-STEP / 2} x2={STEP / 2} y1={0} y2={0} stroke="var(--accent)" strokeWidth={3} />
          <circle r={6} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
        </g>
        <text
          x={x(SIGNAL_BAR)}
          y={HEIGHT - 5}
          className="text-[17px] sm:text-[13px]"
          textAnchor="middle"
          fill="var(--text-2)"
        >
          Signal bar
        </text>
      </svg>

      <figcaption className="mt-5 grid gap-x-6 gap-y-2 border-t border-border pt-5 sm:grid-cols-[auto_1fr]">
        <p aria-live="polite" className="text-[14px] text-text-2">
          <span className="block text-[34px] font-bold leading-none tracking-[-0.02em] tabular-nums text-text-1">
            +{gain.toFixed(1)}%
          </span>
          <span className="mt-1.5 block">
            bought at <span className="tabular-nums">{fillPrice.toFixed(1)}</span>
          </span>
        </p>
        <p className="text-[14px] leading-[1.6] text-text-2 sm:min-h-[68px]">
          {note} <span className="text-text-3">Illustrative prices.</span>
        </p>
      </figcaption>
    </figure>
  );
}
