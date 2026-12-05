"use client";

// ============================================================
// <WizardEngine /> — the orchestrator.
// Layout:
//   Top Bar   : SpiritAnimal (left) + ProgressBar (center) + LanguageToggle (right)
//   Main Stage: QuestionCard OR DefinitionCard (when terminal reached)
//   Bottom    : Back button (path history) + FamilyTree visualization
// ============================================================

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import SpiritAnimal from "./SpiritAnimal";
import ProgressBar from "./ProgressBar";
import LanguageToggle from "./LanguageToggle";
import QuestionCard from "./QuestionCard";
import DefinitionCard from "./DefinitionCard";
import MermaidMap from "./MermaidMap";
import CandidateCard from "./CandidateCard";
import InfoModal from "./InfoModal";
import { useWizard, isAtTerminal } from "@/store/wizardStore";
import { useState } from "react";

export default function WizardEngine() {
  const { t, i18n } = useTranslation();
  const atlasLang = (i18n.language || "en").slice(0, 2);
  const path = useWizard((s) => s.path);
  const begun = useWizard((s) => s.begun);
  const begin = useWizard((s) => s.begin);
  const back = useWizard((s) => s.back);
  const reset = useWizard((s) => s.reset);
  const finish = useWizard((s) => s.finish);
  const finished = useWizard((s) => s.finished);
  const pendingNodes = useWizard((s) => s.pendingNodes);
  const candidateScores = useWizard((s) => s.candidateScores);

  const started = begun;
  const done = isAtTerminal({ path, pendingNodes, finished });
  // Show candidate card at candidate_traditions stage or when scores exist mid-journey
  const showCandidates = started && !done && path.length >= 3 && Object.keys(candidateScores).length > 0 && path[path.length - 1]?.nextNodeIds[0] === "candidate_traditions";

  // Modal states
  const [showWhatAppDoes, setShowWhatAppDoes] = useState(false);
  const [showWhatPersonGains, setShowWhatPersonGains] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* ambient background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 40% at 20% 0%, rgba(251,191,36,0.07) 0%, transparent 60%), radial-gradient(50% 40% at 80% 100%, rgba(147,51,234,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 py-8 md:py-12 overflow-x-hidden">
        {/* ===== Header ===== */}
        <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="w-16 md:w-24 shrink-0">
            <SpiritAnimal />
          </div>
          <div className="flex-1 min-w-[120px]">
            <ProgressBar />
          </div>
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            {/* Info buttons - only show when started */}
            {started && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowWhatAppDoes(true)}
                  className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 md:px-4 py-2 text-xs md:text-sm text-slate-300 hover:border-amber-400/60 hover:bg-slate-800/70 hover:text-amber-200 transition-colors cursor-pointer"
                  aria-label={t("app.whatAppDoes") || "What the app does"}
                >
                  {t("app.whatAppDoes") || "What it does"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowWhatPersonGains(true)}
                  className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 md:px-4 py-2 text-xs md:text-sm text-slate-300 hover:border-amber-400/60 hover:bg-slate-800/70 hover:text-amber-200 transition-colors cursor-pointer"
                  aria-label={t("app.whatPersonGains") || "What a person gains"}
                >
                  {t("app.whatPersonGains") || "What you gain"}
                </button>
              </div>
            )}
            <LanguageToggle />
          </div>
        </header>

        {/* ===== Title (start screen) ===== */}
        <AnimatePresence mode="wait">
          {!started && (
            <motion.div
              key="title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center mb-10"
            >
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent mb-4 break-words">
                {t("app.title")}
              </h1>
              <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto mb-8 px-2">{t("app.subtitle")}</p>
              <button
                type="button"
                onClick={begin}
                className="rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-8 sm:px-10 py-4 text-base md:text-lg font-bold text-slate-950 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                {t("app.start")}
              </button>
              <div className="mt-5">
                <Link
                  href={`/${atlasLang}/atlas`}
                  className="text-sm text-amber-500/80 underline-offset-4 transition-colors hover:text-amber-300 hover:underline"
                >
                  {t("app.browseAtlas") || "Browse the Atlas →"}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== Main stage ===== */}
        {started && (
          <main className="mb-8">
            {showCandidates ? <CandidateCard /> : done ? <DefinitionCard /> : <QuestionCard />}
          </main>
        )}

        {/* ===== Controls (Back / Finish / Restart) ===== */}
        {started && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <button
              type="button"
              onClick={back}
              disabled={path.length === 0}
              className="rounded-xl border border-slate-700 px-4 sm:px-5 py-2.5 text-sm text-slate-300 hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              ← {t("app.back")}
            </button>
            {!done && (
              <button
                type="button"
                onClick={finish}
                className="rounded-xl border border-slate-600 px-4 sm:px-5 py-2.5 text-sm text-slate-300 hover:border-amber-400/60 hover:text-amber-200 transition-colors cursor-pointer"
              >
                {t("app.finish")}
              </button>
            )}
            <button
              type="button"
              onClick={reset}
              className="rounded-xl border border-slate-700 px-4 sm:px-5 py-2.5 text-sm text-slate-400 hover:border-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
            >
              ↺ {t("app.restart")}
            </button>
          </div>
        )}

        {/* ===== The Theogony Decision Map (mermaid.js) ===== */}
        {started && (
          <div className="mb-10">
            <MermaidMap height={360} />
          </div>
        )}

        {/* ===== Footer ===== */}
        <footer className="text-center text-xs text-slate-600 mt-4">
          {t("app.footer")}
          <div className="mt-1">
            <a href="mailto:ij@klaud.uk" className="text-amber-500/80 hover:text-amber-400 transition-colors">
              ij@klaud.uk
            </a>
          </div>
          <div className="mt-1 text-slate-500">
            Copyright 2026 ©{" "}
            <a href="https://www.klaud.uk" className="text-amber-500/80 hover:text-amber-400 transition-colors" target="_blank" rel="noopener noreferrer">
              www.klaud.uk
            </a>
          </div>
        </footer>

        {/* ===== Info Modals ===== */}
        <InfoModal
          isOpen={showWhatAppDoes}
          onClose={() => setShowWhatAppDoes(false)}
          titleKey="whatAppDoes"
          contentKey="whatAppDoes"
        />
        <InfoModal
          isOpen={showWhatPersonGains}
          onClose={() => setShowWhatPersonGains(false)}
          titleKey="whatPersonGains"
          contentKey="whatPersonGains"
        />
      </div>
    </div>
  );
}
