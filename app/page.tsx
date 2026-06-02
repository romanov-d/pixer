"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, GridFour, IdentificationCard, FilmStrip, Sparkle, Package } from "@phosphor-icons/react";
import {
  PRESETS,
  FORMATS,
  DEFAULT_SELECTED,
  type Format,
  type Preset,
} from "@/lib/presets";

export default function AssetPage() {
  return (
    <main className="flex min-h-full items-start justify-center p-2 sm:p-4 lg:p-6">
      <div className="grid w-full max-w-[1600px] grid-cols-1 gap-4 rounded-[28px] bg-surface p-3 shadow-[0_20px_60px_-25px_rgba(28,25,23,0.25)] ring-1 ring-black/5 lg:grid-cols-[280px_1fr] lg:p-4">
        <LeftPanel />
        <RightPanel />
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 1 — Your product (unchanged scope: kept as-is per the spec)    */
/* ------------------------------------------------------------------ */

function LeftPanel() {
  return (
    <section className="rounded-3xl bg-surface-muted/70 p-4">
      <StepLabel>Step 1</StepLabel>
      <h2 className="mb-3 text-xl font-bold tracking-tight">Your product</h2>

      <div className="rounded-3xl bg-surface p-3 shadow-sm ring-1 ring-black/5">
        <div className="relative overflow-hidden rounded-2xl bg-[#7b2ff7]">
          <button
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-stone-800/80 text-white"
            aria-label="Remove product"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <div className="flex h-44 items-center justify-center bg-stone-100">
            <img src="/assets/product_raw.png" className="w-full h-full object-cover" alt="Raw product" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-surface-muted px-3 py-2 text-xs">
          <span className="truncate font-medium text-ink">
            funny-plush-toy…
          </span>
          <span className="shrink-0 text-ink-faint">49 KB</span>
        </div>
      </div>

      {/* More angles */}
      <div className="mt-4 flex items-start gap-3">
        <p className="w-14 shrink-0 text-xs font-semibold leading-tight text-ink-soft">
          More angles
          <span className="block font-normal text-ink-faint">· optional</span>
        </p>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-line bg-surface text-ink-faint transition hover:border-accent hover:text-accent"
              aria-label="Add angle"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Product meta */}
      <div className="mt-4 rounded-2xl bg-surface p-3 shadow-sm ring-1 ring-black/5">
        <p className="font-serif text-sm italic text-ink-faint">This is</p>
        <p className="mt-1 rounded-lg bg-surface-muted px-3 py-2 text-sm font-semibold">
          Muscle Dog Plush Toy
        </p>
        <div className="relative mt-2">
          <select className="w-full appearance-none rounded-lg bg-surface-muted px-3 py-2 text-sm text-ink-soft outline-none">
            <option>Kids &amp; pet</option>
            <option>Home</option>
            <option>Electronics</option>
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
            fill="none"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 2 — Configure render (redesigned)                              */
/* ------------------------------------------------------------------ */

function RightPanel() {
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [format, setFormat] = useState<Format>("1:1");

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const count = selected.length;
  const credits = count * 4;
  const orderedSelected = PRESETS.filter((p) => selected.includes(p.id));

  return (
    <section className="px-1 pb-1 pt-2 sm:px-3">
      {/* Header + tabs */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <StepLabel>Step 2</StepLabel>
          <h2 className="text-xl font-bold tracking-tight">Configure render</h2>
        </div>
        <Tabs />
      </div>

      {/* (1) Visual result block: photos → AI → full set */}
      <HeroFlow selected={orderedSelected} />

      {/* Choose images */}
      <div className="mb-3 mt-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Choose product images</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelected(count === PRESETS.length ? [] : PRESETS.map(p => p.id))}
            className="text-xs font-semibold text-ink hover:text-accent transition"
          >
            {count === PRESETS.length ? "Deselect all" : "Select all"}
          </button>
          <span className="text-xs font-medium text-ink-faint">
            {count} of {PRESETS.length} selected
          </span>
        </div>
      </div>

      {/* (2)(3) Visual preset cards with clear selected state */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3">
        {PRESETS.map((p) => (
          <PresetCard
            key={p.id}
            preset={p}
            selected={selected.includes(p.id)}
            onToggle={() => toggle(p.id)}
          />
        ))}
      </div>

      {/* (5) Result preview reflecting the current selection */}
      <ResultPreview selected={orderedSelected} />

      {/* (4) One shared Custom instructions block */}
      <div className="mt-3">
        <label className="mb-1.5 block text-xs font-medium text-ink-soft">
          Custom instructions{" "}
          <span className="text-ink-faint">· optional</span>
        </label>
        <div className="relative">
          <textarea
            id="custom-instructions"
            rows={2}
            defaultValue="amazon style"
            placeholder="e.g. warm tones, minimal props, match our brand colors…"
            className="w-full resize-none rounded-2xl border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-ink-faint focus:border-accent focus:ring-2 focus:ring-accent/15"
          />
          <button
            className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white shadow-sm transition hover:brightness-105"
            aria-label="Apply instructions"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path
                d="M12 19V5M5 12l7-7 7 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Warm tones", "Minimal props", "High contrast"].map((tag) => (
            <button
              key={tag}
              onClick={() => {
                const ta = document.getElementById("custom-instructions") as HTMLTextAreaElement;
                if (ta) {
                  const val = ta.value.trim();
                  ta.value = val ? `${val}, ${tag.toLowerCase()}` : tag.toLowerCase();
                }
              }}
              className="rounded-lg bg-surface-muted px-2 py-1 text-[11px] font-medium text-ink-soft hover:bg-line transition"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Format + (6) CTA */}
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <FormatSelector value={format} onChange={setFormat} />
        <div className="ml-auto">
          <button
            disabled={count === 0}
            className="group flex w-full flex-col items-start rounded-2xl bg-ink px-6 py-3 text-left text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            <span className="flex items-center gap-2 text-[15px] font-semibold">
              Generate{" "}
              <motion.span
                key={count}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="inline-block"
              >
                {count}
              </motion.span>{" "}
              Amazon image{count === 1 ? "" : "s"}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                fill="none"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-xs text-white/60">
              {credits} credits · {format} · 54 left after
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function StepLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-1.5 inline-block rounded-md bg-surface-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
      {children}
    </span>
  );
}

function Tabs() {
  const tabs = [
    { id: "photo", label: "Photo", icon: <Camera weight="duotone" className="h-3.5 w-3.5" /> },
    { id: "asset", label: "Asset", icon: <GridFour weight="duotone" className="h-3.5 w-3.5" />, active: true },
    { id: "card", label: "Card", icon: <IdentificationCard weight="duotone" className="h-3.5 w-3.5" /> },
    { id: "video", label: "Video", icon: <FilmStrip weight="duotone" className="h-3.5 w-3.5" />, soon: true },
  ];
  return (
    <div className="flex items-center gap-1 rounded-full bg-surface-muted p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            t.active
              ? "bg-ink text-white shadow"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          <span className="flex items-center opacity-80">{t.icon}</span>
          {t.label}
          {t.soon && (
            <span className="ml-0.5 rounded bg-line px-1 py-0.5 text-[8px] font-bold uppercase tracking-wide text-ink-faint">
              Soon
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

/** (1) The hero: one product → AI → a full set of 5–7 images. */
function HeroFlow({ selected }: { selected: Preset[] }) {
  const tiles = (selected.length ? selected : PRESETS).slice(0, 7);
  return (
    <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-r from-surface-muted to-accent-soft/60 p-3 ring-1 ring-black/5 sm:flex-row sm:gap-3">
      {/* input photo */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-stone-100 shadow-sm">
          <img src="/assets/product_raw.png" className="w-full h-full object-cover" alt="Raw product" />
        </div>
        <span className="text-[10px] font-medium text-ink-faint">
          Your photo
        </span>
      </div>

      <FlowArrow />

      {/* AI */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white text-xl shadow-md">
          <Sparkle weight="duotone" />
        </div>
        <span className="text-[10px] font-semibold text-ink">AI</span>
      </div>

      <FlowArrow />

      {/* output set */}
      <div className="flex flex-1 flex-col items-center gap-1.5 sm:items-start">
        <div className="grid grid-cols-7 gap-1.5">
          {tiles.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, type: "spring" }}
              className="h-11 w-11"
            >
              {t.preview}
            </motion.div>
          ))}
        </div>
        <span className="text-[10px] font-medium text-ink-soft">
          Ready-to-upload Amazon image set ·{" "}
          <span className="font-semibold text-accent">
            {tiles.length} images
          </span>
        </span>
      </div>
    </div>
  );
}

function FlowArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 rotate-90 text-ink-faint sm:rotate-0"
      fill="none"
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** (2)(3) A preset card: visual example + clear selected/not-selected state. */
function PresetCard({
  preset,
  selected,
  onToggle,
}: {
  preset: Preset;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={selected}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-surface p-2.5 text-left transition ${
        selected
          ? "border-accent shadow-[0_0_0_1px_var(--accent)]"
          : "border-line hover:border-ink-faint"
      }`}
    >
      {/* selected indicator */}
      <motion.span
        initial={false}
        animate={{
          scale: selected ? 1 : 0,
          opacity: selected ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="absolute right-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-accent text-white"
      >
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>

      {/* visual example */}
      <div className="mb-2 aspect-[4/3] w-full">{preset.preview}</div>

      <div className="flex items-center gap-1.5 text-ink-soft group-hover:text-ink transition-colors">
        <span className="text-base flex items-center">{preset.icon}</span>
        <span className="text-[13px] font-semibold leading-tight text-ink">
          {preset.title}
        </span>
      </div>
      <p className="mt-0.5 text-[11px] leading-snug text-ink-faint">
        {preset.subtitle}
      </p>
    </button>
  );
}

/** (5) Result preview — what the user walks away with. */
function ResultPreview({ selected }: { selected: Preset[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-surface-muted/60 p-3">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent text-lg">
          <Package weight="duotone" />
        </span>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold text-ink">
            Your Amazon image set
          </p>
          <p className="text-[11px] text-ink-faint">
            {selected.length} image{selected.length === 1 ? "" : "s"} ready to
            upload
          </p>
        </div>
      </div>
      <div className="ml-auto flex items-center -space-x-2">
        {selected.length === 0 ? (
          <span className="text-[11px] text-ink-faint">
            Pick at least one image type
          </span>
        ) : (
          selected.slice(0, 8).map((p) => (
            <div
              key={p.id}
              className="h-9 w-9 rounded-lg ring-2 ring-surface"
              title={p.title}
            >
              {p.preview}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function FormatSelector({
  value,
  onChange,
}: {
  value: Format;
  onChange: (f: Format) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-ink-soft">Format</p>
      <div className="flex items-center gap-1 rounded-xl bg-surface-muted p-1">
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
              value === f
                ? "bg-ink text-white shadow"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            <RatioGlyph
              ratio={f}
              className={value === f ? "text-white" : "text-ink-faint"}
            />
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}

function RatioGlyph({
  ratio,
  className = "",
}: {
  ratio: Format;
  className?: string;
}) {
  const dims: Record<Format, { w: number; h: number }> = {
    "9:16": { w: 8, h: 13 },
    "3:4": { w: 10, h: 13 },
    "1:1": { w: 12, h: 12 },
    "4:3": { w: 13, h: 10 },
    "16:9": { w: 13, h: 8 },
  };
  const { w, h } = dims[ratio];
  return (
    <svg viewBox="0 0 14 14" className={`h-3.5 w-3.5 ${className}`}>
      <rect
        x={(14 - w) / 2}
        y={(14 - h) / 2}
        width={w}
        height={h}
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/** The muscle-dog plush, used in the left panel and hero input tile. */
function PlushGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden>
      <ellipse cx="11" cy="9" rx="5" ry="7" fill="#b9844f" />
      <ellipse cx="29" cy="9" rx="5" ry="7" fill="#b9844f" />
      <circle cx="20" cy="13" r="10" fill="#c9925a" />
      <circle cx="16" cy="12" r="1.6" fill="#3b2a17" />
      <circle cx="24" cy="12" r="1.6" fill="#3b2a17" />
      <ellipse cx="20" cy="16" rx="2.4" ry="1.8" fill="#3b2a17" />
      <path
        d="M9 26c0-3 5-5 11-5s11 2 11 5c0 8-2 18-11 18S9 34 9 26z"
        fill="#c9925a"
      />
      <path
        d="M14 30c2 1.5 4 2 6 2s4-.5 6-2"
        stroke="#9a6c3d"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
