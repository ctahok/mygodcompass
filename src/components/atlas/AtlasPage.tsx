"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import type { AtlasLang, Branch } from "@/data/atlas/types";
import { isFallback, pick } from "@/data/atlas/types";
import {
  BRANCHES,
  childrenOf,
  getBranch,
  pathTo,
  siblingsOf,
  stats,
} from "@/data/atlas/islam";
import { at, eraText, kindLabel } from "@/lib/atlasText";
import { StatusBadge, MetaBadge } from "./AtlasBadges";
import CountingPanel from "./CountingPanel";

const LANGS: AtlasLang[] = ["en", "ru", "az"];
const DEPTH_KEY = "atlas-depth";

function href(lang: AtlasLang, ids: string[]): string {
  return `/${lang}/atlas${ids.length ? "/" + ids.join("/") : ""}`;
}

function FallbackNote({ show, lang }: { show: boolean; lang: AtlasLang }) {
  if (!show) return null;
  return (
    <p className="mt-1 text-[11px] italic text-slate-500" title={at("fallback", lang)}>
      EN · {at("fallback", lang)}
    </p>
  );
}

function SearchBox({ lang }: { lang: AtlasLang }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return [];
    return BRANCHES.filter((b) => {
      const hay = [b.name.en, b.name.ru, b.name.az, ...(b.altNames ?? [])]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    }).slice(0, 10);
  }, [q]);

  return (
    <div className="relative">
      <label className="sr-only" htmlFor="atlas-search">
        {at("search", lang)}
      </label>
      <input
        id="atlas-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={at("searchPlaceholder", lang)}
        className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:border-amber-500/50 focus:outline-none"
      />
      {q.trim().length >= 2 && (
        <div className="absolute z-30 mt-1 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">{at("noResults", lang)}</p>
          ) : (
            results.map((r) => (
              <Link
                key={r.id}
                href={href(lang, pathTo(r.id).map((p) => p.id))}
                className="flex items-center justify-between gap-3 border-b border-slate-900 px-4 py-2.5 text-sm text-slate-300 last:border-0 hover:bg-slate-900"
                onClick={() => setQ("")}
              >
                <span className="truncate">{pick(r.name, lang)}</span>
                <span className="shrink-0 text-[11px] text-slate-600">
                  {pathTo(r.id)
                    .slice(1, -1)
                    .map((p) => pick(p.name, lang))
                    .join(" › ")}
                </span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function Breadcrumbs({ node, lang }: { node: Branch; lang: AtlasLang }) {
  const trail = pathTo(node.id);
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
      <Link href={href(lang, [])} className="hover:text-amber-300">
        {at("title", lang)}
      </Link>
      {trail.map((p, i) => (
        <span key={p.id} className="flex items-center gap-1.5">
          <span className="text-slate-700">/</span>
          {i === trail.length - 1 ? (
            <span className="text-slate-300">{pick(p.name, lang)}</span>
          ) : (
            <Link href={href(lang, trail.slice(0, i + 1).map((x) => x.id))} className="hover:text-amber-300">
              {pick(p.name, lang)}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

function DepthLadder({
  node,
  lang,
  depth,
  setDepth,
}: {
  node: Branch;
  lang: AtlasLang;
  depth: number;
  setDepth: (d: number) => void;
}) {
  const levels = [
    { n: 1, key: "glance", available: true },
    { n: 2, key: "brief", available: !!node.brief },
    // Always reachable: a leaf still explains that it is the end of the branch.
    { n: 3, key: "deep", available: true },
  ];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] uppercase tracking-wide text-slate-500">{at("depth", lang)}</span>
        <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/60 p-1">
          {levels.map((l) => (
            <button
              key={l.key}
              type="button"
              disabled={!l.available}
              onClick={() => setDepth(l.n)}
              aria-pressed={depth === l.n}
              className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                depth === l.n
                  ? "bg-amber-500/15 text-amber-200"
                  : l.available
                    ? "text-slate-400 hover:text-slate-200"
                    : "cursor-not-allowed text-slate-700"
              }`}
            >
              {at(l.key, lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <p className="text-base leading-relaxed text-slate-200">
          {pick(node.glance, lang)}
          <FallbackNote show={isFallback(node.glance, lang)} lang={lang} />
        </p>

        <AnimatePresence initial={false}>
          {depth >= 2 && node.brief && (
            <motion.p
              key="brief"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm leading-relaxed text-slate-400"
            >
              {pick(node.brief, lang)}
              <FallbackNote show={isFallback(node.brief, lang)} lang={lang} />
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {depth >= 3 && (
            <motion.div
              key="deep"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
            >
              {node.deep ? (
                <>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {pick(node.deep, lang)}
                    <FallbackNote show={isFallback(node.deep, lang)} lang={lang} />
                  </p>
                </>
              ) : (
                <p className="text-sm leading-relaxed text-slate-400">
                  {childrenOf(node.id).length > 0 ? at("deepEndChildren", lang) : at("deepEndLeaf", lang)}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ChildCard({ child, lang }: { child: Branch; lang: AtlasLang }) {
  return (
    <Link
      href={href(lang, pathTo(child.id).map((p) => p.id))}
      className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition-colors hover:border-amber-500/40 hover:bg-slate-900/70"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-slate-200 group-hover:text-amber-200">{pick(child.name, lang)}</h3>
          <StatusBadge status={child.status} lang={lang} />
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">{pick(child.glance, lang)}</p>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-600">
        <span>{kindLabel(child.kind, lang)}</span>
        <span className="text-amber-500/70 transition-transform group-hover:translate-x-0.5">→</span>
      </div>
    </Link>
  );
}

export default function AtlasPage({ locale, slug }: { locale: string; slug: string[] }) {
  const lang: AtlasLang = (LANGS.includes(locale as AtlasLang) ? locale : "en") as AtlasLang;
  const [depth, setDepthState] = useState(2);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(DEPTH_KEY));
    if (saved >= 1 && saved <= 3) setDepthState(saved);
  }, []);

  const setDepth = (d: number) => {
    setDepthState(d);
    try {
      window.localStorage.setItem(DEPTH_KEY, String(d));
    } catch {
      /* private mode */
    }
  };

  if (slug.length === 0) {
    const s = stats();
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-14 md:py-14">
          <Link href={`/${lang}`} className="text-xs text-slate-500 hover:text-amber-300">
            ← {at("backToCompass", lang)}
          </Link>
          <h1 className="mt-4 bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-4xl font-black tracking-tight text-transparent md:text-5xl">
            {at("title", lang)}
          </h1>
          <p className="mt-2 text-slate-400">{at("subtitle", lang)}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500">{at("intro", lang)}</p>

          <div className="mt-6">
            <SearchBox lang={lang} />
          </div>

          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("allTraditions", lang)}</h2>
            <Link
              href={href(lang, ["islam"])}
              className="group mt-2 block rounded-2xl border border-amber-500/25 bg-gradient-to-br from-slate-900/80 to-slate-950 p-5 transition-colors hover:border-amber-500/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-amber-100">Islam</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {s.total} {at("nodes", lang)} · {s.extant + s.contested} {at("living", lang)} · {s.maxDepth}{" "}
                    {at("depthLevels", lang)}
                  </p>
                </div>
                <span className="rounded-full border border-amber-500/30 px-3 py-1 text-xs text-amber-300">
                  {at("openIslam", lang)} →
                </span>
              </div>
            </Link>
            <p className="mt-2 text-xs text-slate-600">{at("comingSoon", lang)}</p>
          </div>

          <div className="mt-10">
            <CountingPanel lang={lang} />
          </div>
        </div>
      </main>
    );
  }

  const node = getBranch(slug[slug.length - 1]);
  const expected = node ? pathTo(node.id).map((p) => p.id) : [];
  const validPath = !!node && expected.length === slug.length && expected.every((id, i) => id === slug[i]);

  if (!node || !validPath) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-20 text-center text-slate-300">
        <p className="text-lg">404 — no such branch.</p>
        <Link href={href(lang, [])} className="mt-4 inline-block text-sm text-amber-300 hover:underline">
          {at("title", lang)}
        </Link>
      </main>
    );
  }

  const kids = childrenOf(node.id);
  const siblings = siblingsOf(node.id);
  const parent = node.parentId ? getBranch(node.parentId) : undefined;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-14 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs node={node} lang={lang} />
          <Link href={`/${lang}`} className="text-xs text-slate-600 hover:text-amber-300">
            {at("backToCompass", lang)}
          </Link>
        </div>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={node.status} lang={lang} />
            <MetaBadge>{kindLabel(node.kind, lang)}</MetaBadge>
            {node.era && <MetaBadge>{eraText(node.era, lang)}</MetaBadge>}
            {node.place && <MetaBadge>{pick(node.place, lang)}</MetaBadge>}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 md:text-4xl">
            {pick(node.name, lang)}
          </h1>
          {node.altNames?.length ? (
            <p className="mt-1 text-sm text-slate-500">
              {at("alsoKnown", lang)}: {node.altNames.join(", ")}
            </p>
          ) : null}
        </header>

        {!node.name[lang] && (
          <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-500/5 px-4 py-3 text-xs leading-relaxed text-sky-200/80">
            {at("untranslatedBanner", lang)}
          </div>
        )}

        <div className="mt-3">
          <SearchBox lang={lang} />
        </div>

        <DepthLadder node={node} lang={lang} depth={depth} setDepth={setDepth} />

        {node.split && (
          <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-wide text-amber-300/80">
              {at("whySplit", lang)}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-amber-100/80">{pick(node.split, lang)}</p>
          </div>
        )}

        {node.distinctives?.length ? (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {node.distinctives.map((d, i) => (
              <li key={i} className="rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-sm text-slate-400">
                {pick(d, lang)}
              </li>
            ))}
          </ul>
        ) : null}

        {(node.texts?.length || node.figures?.length) && (
          <div className={`mt-5 grid gap-3 ${node.texts?.length && node.figures?.length ? "sm:grid-cols-2" : ""}`}>
            {node.texts?.length ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-3">
                <h2 className="text-[11px] uppercase tracking-wide text-slate-500">{at("texts", lang)}</h2>
                <p className="mt-1 text-sm text-slate-400">{node.texts.join(" · ")}</p>
              </div>
            ) : null}
            {node.figures?.length ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-3">
                <h2 className="text-[11px] uppercase tracking-wide text-slate-500">{at("figures", lang)}</h2>
                <p className="mt-1 text-sm text-slate-400">{node.figures.join(" · ")}</p>
              </div>
            ) : null}
          </div>
        )}

        {kids.length > 0 && (
          <section className="mt-10">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-200">
                {at("children", lang)} <span className="text-slate-600">({kids.length})</span>
              </h2>
              <p className="text-xs text-slate-600">{at("childrenHint", lang)}</p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {kids.map((k) => (
                <ChildCard key={k.id} child={k} lang={lang} />
              ))}
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("siblings", lang)}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {siblings.map((s) => (
                <Link
                  key={s.id}
                  href={href(lang, pathTo(s.id).map((p) => p.id))}
                  className="rounded-full border border-slate-800 bg-slate-900/40 px-3 py-1 text-xs text-slate-400 hover:border-slate-600 hover:text-slate-200"
                >
                  {pick(s.name, lang)}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900/30 p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{at("sources", lang)}</h2>
          <ul className="mt-2 space-y-1.5">
            {node.sources.map((src) => (
              <li key={src.url} className="text-sm">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400/80 hover:text-amber-300 hover:underline"
                >
                  {src.title}
                </a>
                <span className="ml-2 text-[11px] uppercase tracking-wide text-slate-600">{src.kind}</span>
              </li>
            ))}
          </ul>
          {parent && (
            <Link
              href={href(lang, pathTo(parent.id).map((p) => p.id))}
              className="mt-3 inline-block text-xs text-slate-500 hover:text-amber-300"
            >
              ↑ {pick(parent.name, lang)}
            </Link>
          )}
        </section>

        <footer className="mt-8 text-center text-[11px] leading-relaxed text-slate-600">{at("descriptive", lang)}</footer>
      </div>
    </main>
  );
}
