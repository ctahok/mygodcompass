// ============================================================
// Atlas — typed, source-bearing map of traditions and branches
// ============================================================
// A branch is a node in a tree (with optional extra parents for
// transversal cases like Sufi orders). Content is authored in tiers so the
// UI can reveal more on demand instead of dumping everything at once.

export type AtlasLang = "en" | "ru" | "az";

/** Localized text. Missing locales fall back to English (badged in the UI). */
export type LText = Partial<Record<AtlasLang, string>>;

/** Living status of a branch, as of the atlas revision. */
export type BranchStatus =
  | "extant" // has living adherents today
  | "extinct" // historical; no organised community today
  | "contested" // self-identification or classification is disputed
  | "separate"; // grew out of Islam, but does not identify as Muslim

export type BranchKind =
  | "tradition"
  | "denomination"
  | "school" // school of law (fiqh)
  | "creed" // school of theology (aqida)
  | "order" // Sufi tariqa
  | "movement"
  | "current" // diffuse tendency rather than organisation
  | "offshoot";

export type SourceKind = "encyclopedia" | "academic" | "primary" | "database";

export interface AtlasSource {
  title: string;
  url: string;
  kind: SourceKind;
}

export interface Branch {
  id: string;
  /** null only for the root. */
  parentId: string | null;
  /** Additional parents for transversal branches (e.g. an order rooted in two families). */
  extraParentIds?: string[];
  name: LText;
  altNames?: string[];
  kind: BranchKind;
  status: BranchStatus;
  /** Approximate founding / floruit, free text ("8th c. CE"). */
  era?: string;
  place?: LText;
  /** One line. Always present. */
  glance: LText;
  /** One paragraph. Present for most nodes. */
  brief?: LText;
  /** Long form: history, doctrine, internal debates. Major nodes only. */
  deep?: LText;
  /** Why this node separated from its parent — the edge label. */
  split?: LText;
  /** What distinguishes it internally, as short bullets. */
  distinctives?: LText[];
  /** Primary texts or corpora commonly cited by adherents. */
  texts?: string[];
  /** Figures usually named as founders or authorities. */
  figures?: string[];
  sources: AtlasSource[];
}

/** Pick a localized string with English fallback. */
export function pick(text: LText | undefined, lang: AtlasLang): string {
  if (!text) return "";
  return text[lang] || text.en || Object.values(text).find(Boolean) || "";
}

/** True when the requested locale is missing and English is shown instead. */
export function isFallback(text: LText | undefined, lang: AtlasLang): boolean {
  return !!text && !text[lang] && !!text.en && lang !== "en";
}
