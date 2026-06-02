import type { ReactNode } from "react";
import { Image, Couch, MagnifyingGlass, Hand, CheckCircle, Ruler, Sparkle, Scales } from "@phosphor-icons/react";

/**
 * A consistent little stand-in for "the product" (the muscle dog plush from the
 * left panel) so every preview reads as the same item shown in a different
 * context. Kept abstract on purpose — these are placeholder previews.
 */
function ProductGlyph({
  className = "",
  tone = "#b9844f",
}: {
  className?: string;
  tone?: string;
}) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden>
      {/* ears */}
      <ellipse cx="11" cy="9" rx="5" ry="7" fill={tone} />
      <ellipse cx="29" cy="9" rx="5" ry="7" fill={tone} />
      {/* head */}
      <circle cx="20" cy="13" r="10" fill={tone} />
      <circle cx="16" cy="12" r="1.6" fill="#3b2a17" />
      <circle cx="24" cy="12" r="1.6" fill="#3b2a17" />
      <ellipse cx="20" cy="16" rx="2.4" ry="1.8" fill="#3b2a17" />
      {/* muscly body */}
      <path
        d="M9 26c0-3 5-5 11-5s11 2 11 5c0 8-2 18-11 18S9 34 9 26z"
        fill={tone}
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

const frame =
  "relative h-full w-full overflow-hidden rounded-lg ring-1 ring-black/10";

/** Per-type preview illustrations — the "small visual example" on each card. */
const previews: Record<string, ReactNode> = {
  main: (
    <div className={`${frame} bg-stone-50 flex items-center justify-center`}>
      <img src="/assets/preset_main.png" className="w-full h-full object-cover" alt="Main" />
      <div className="absolute top-2 left-0 bg-[#232f3e] text-white text-[6px] px-1.5 py-0.5 rounded-r font-bold tracking-wider">
        BEST SELLER
      </div>
    </div>
  ),
  lifestyle: (
    <div className={`${frame}`}>
      <img src="/assets/preset_lifestyle.png" className="w-full h-full object-cover" alt="Lifestyle" />
      <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[7px] font-bold text-stone-800 shadow-sm">
        Matches Any Decor
      </div>
    </div>
  ),
  closeup: (
    <div className={`${frame} bg-stone-50 flex items-center justify-center`}>
      <img src="/assets/preset_closeup.png" className="w-full h-full object-cover" alt="Close-up" />
      <div className="absolute top-3 left-2 flex items-center gap-1">
        <div className="h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-white"></div>
        <div className="h-px w-3 bg-white shadow-sm"></div>
        <div className="bg-white/95 px-1.5 py-0.5 rounded text-[6px] font-bold text-stone-800 shadow-sm">Reinforced Stitching</div>
      </div>
      <div className="absolute bottom-3 right-2 flex items-center gap-1 flex-row-reverse">
        <div className="h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-white"></div>
        <div className="h-px w-3 bg-white shadow-sm"></div>
        <div className="bg-white/95 px-1.5 py-0.5 rounded text-[6px] font-bold text-stone-800 shadow-sm">Ultra Soft Plush</div>
      </div>
    </div>
  ),
  inuse: (
    <div className={`${frame} bg-stone-50 flex items-center justify-center`}>
      <img src="/assets/preset_inuse.png" className="w-full h-full object-cover" alt="In use" />
      <div className="absolute top-2 right-2 bg-emerald-500 text-white px-1.5 py-0.5 rounded text-[6px] font-bold shadow-md flex items-center gap-0.5">
        <span>✓</span> 100% Safe
      </div>
    </div>
  ),
  benefits: (
    <div className={`${frame} bg-emerald-50 flex items-center justify-center`}>
      <img src="/assets/preset_benefits.png" className="w-full h-full object-cover" alt="Benefits" />
      <div className="absolute left-1.5 top-2 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1">
        <span className="text-emerald-500 text-[7px]">✓</span>
        <span className="text-[6px] font-bold text-stone-800">Machine Washable</span>
      </div>
      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1">
        <span className="text-emerald-500 text-[7px]">✓</span>
        <span className="text-[6px] font-bold text-stone-800">Tear-Resistant</span>
      </div>
      <div className="absolute left-1.5 bottom-2 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1">
        <span className="text-emerald-500 text-[7px]">✓</span>
        <span className="text-[6px] font-bold text-stone-800">Hypoallergenic</span>
      </div>
    </div>
  ),
  size: (
    <div className={`${frame} bg-stone-50 flex items-center justify-center`}>
      <img src="/assets/preset_size.png" className="w-full h-full object-cover" alt="Size" />
      <div className="absolute bottom-1.5 left-4 right-4 flex items-center gap-1 bg-white/80 backdrop-blur-md px-1.5 py-0.5 rounded shadow-sm">
        <span className="text-[7px] leading-none text-stone-600">⟵</span>
        <span className="h-px flex-1 bg-stone-400" />
        <span className="text-[7px] leading-none text-stone-800 font-bold tracking-wide">8 in</span>
        <span className="h-px flex-1 bg-stone-400" />
        <span className="text-[7px] leading-none text-stone-600">⟶</span>
      </div>
      <div className="absolute right-1.5 top-3 bottom-6 flex flex-col items-center gap-1 bg-white/80 backdrop-blur-md px-0.5 py-1.5 rounded shadow-sm">
        <span className="text-[7px] leading-none text-stone-600">↑</span>
        <span className="w-px flex-1 bg-stone-400" />
        <span className="text-[7px] leading-none text-stone-800 font-bold tracking-wide -rotate-90 my-2">12 in</span>
        <span className="w-px flex-1 bg-stone-400" />
        <span className="text-[7px] leading-none text-stone-600">↓</span>
      </div>
    </div>
  ),
  hero: (
    <div className={`${frame} flex items-center justify-center bg-stone-900`}>
      <img src="/assets/preset_hero.png" className="w-full h-full object-cover opacity-85" alt="Hero" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent pt-8 pb-2 px-2 text-center">
        <p className="text-[10px] font-black tracking-widest text-white uppercase drop-shadow-md">The Ultimate</p>
        <p className="text-[6px] font-bold text-accent uppercase tracking-wide mt-0.5">Muscle Dog Plush</p>
      </div>
    </div>
  ),
  comparison: (
    <div className={`${frame} bg-stone-50`}>
      <img src="/assets/preset_comparison.png" className="w-full h-full object-cover" alt="Comparison" />
      <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white shadow-[0_0_4px_rgba(0,0,0,0.5)] -translate-x-1/2 z-10" />
      <div className="absolute top-2 left-2 bg-accent text-white px-1.5 py-0.5 rounded text-[6px] font-bold shadow-md z-20">
        OURS
      </div>
      <div className="absolute top-2 right-2 bg-stone-500 text-white px-1.5 py-0.5 rounded text-[6px] font-bold shadow-md z-20">
        THEIRS
      </div>
      <div className="absolute bottom-2 left-2 bg-white rounded-full p-0.5 shadow-md z-20 flex items-center justify-center h-4 w-4">
        <span className="text-[10px] leading-none text-emerald-500 font-bold">✓</span>
      </div>
      <div className="absolute bottom-2 right-2 bg-white rounded-full p-0.5 shadow-md z-20 flex items-center justify-center h-4 w-4">
        <span className="text-[10px] leading-none text-red-500 font-bold">✗</span>
      </div>
    </div>
  ),
};

function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`absolute flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[8px] font-bold text-white shadow-sm ${className}`}
    >
      {children}
    </span>
  );
}

export type Preset = {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  preview: ReactNode;
};

export const PRESETS: Preset[] = [
  {
    id: "main",
    title: "Main image",
    subtitle: "White background, clean marketplace shot",
    icon: <Image weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.main,
  },
  {
    id: "lifestyle",
    title: "Lifestyle",
    subtitle: "Product in a real buyer scene",
    icon: <Couch weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.lifestyle,
  },
  {
    id: "closeup",
    title: "Close-up",
    subtitle: "Materials, labels, details, texture",
    icon: <MagnifyingGlass weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.closeup,
  },
  {
    id: "inuse",
    title: "In use",
    subtitle: "Shows how the product is used",
    icon: <Hand weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.inuse,
  },
  {
    id: "benefits",
    title: "Benefits",
    subtitle: "Visual proof of the product value",
    icon: <CheckCircle weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.benefits,
  },
  {
    id: "size",
    title: "Size / Specs",
    subtitle: "Scale, proportions, practical context",
    icon: <Ruler weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.size,
  },
  {
    id: "hero",
    title: "Hero",
    subtitle: "Premium ad-ready product shot",
    icon: <Sparkle weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.hero,
  },
  {
    id: "comparison",
    title: "Comparison",
    subtitle: "Makes the better choice obvious",
    icon: <Scales weight="duotone" className="h-[1.1em] w-[1.1em]" />,
    preview: previews.comparison,
  },
];

export const FORMATS = ["9:16", "3:4", "1:1", "4:3", "16:9"] as const;
export type Format = (typeof FORMATS)[number];

/** Default selection mirrors the original screenshot's "recommended" set. */
export const DEFAULT_SELECTED = [
  "main",
  "lifestyle",
  "closeup",
  "inuse",
  "benefits",
  "size",
  "hero",
];
