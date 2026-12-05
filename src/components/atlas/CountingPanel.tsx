"use client";

import type { AtlasLang } from "@/data/atlas/types";
import { pick } from "@/data/atlas/types";
import { COUNTING_CONTEXT, countViews, stats } from "@/data/atlas/islam";
import { at } from "@/lib/atlasText";

export default function CountingPanel({ lang }: { lang: AtlasLang }) {
  const views = countViews();
  const s = stats();

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-amber-200">{at("countingTitle", lang)}</h2>
        <span className="text-xs text-slate-500">
          {s.total} {at("nodes", lang)} · {s.extant + s.contested} {at("living", lang)} · {s.maxDepth} {at("depthLevels", lang)}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{at("countingIntro", lang)}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {views.map((v) => (
          <div key={v.id} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-slate-200">{pick(v.label, lang)}</span>
              <span className="font-mono text-lg text-amber-300">{v.count}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{pick(v.note, lang)}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-4 border-t border-slate-800 pt-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("hadith", lang)}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">{pick(COUNTING_CONTEXT.hadith, lang)}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("savedClaims", lang)}</h3>
          <ul className="mt-1 space-y-1.5">
            {COUNTING_CONTEXT.savedClaims.map((c, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-500/70" />
                <span>{pick(c, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("method", lang)}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">{pick(COUNTING_CONTEXT.method, lang)}</p>
        </div>
      </div>

      <p className="mt-4 border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-500">
        {at("descriptive", lang)}
      </p>
    </section>
  );
}
