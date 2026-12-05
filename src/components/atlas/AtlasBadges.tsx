"use client";

import type { AtlasLang, Branch } from "@/data/atlas/types";
import { statusLabel } from "@/lib/atlasText";

const STATUS_STYLES: Record<Branch["status"], string> = {
  extant: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  extinct: "border-slate-600/60 bg-slate-800/40 text-slate-400",
  contested: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  separate: "border-violet-500/40 bg-violet-500/10 text-violet-300",
};

export function StatusBadge({ status, lang }: { status: Branch["status"]; lang: AtlasLang }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_STYLES[status]}`}>
      {statusLabel(status, lang)}
    </span>
  );
}

export function MetaBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/60 px-2.5 py-0.5 text-[11px] text-slate-400">
      {children}
    </span>
  );
}
