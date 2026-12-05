// ============================================================
// Atlas UI strings. Kept separate from the wizard's i18n bundle so the atlas
// can be read without booting the quiz's translation resources.
// ============================================================

import type { AtlasLang, BranchKind, BranchStatus } from "@/data/atlas/types";

type Dict = Record<string, string>;

const EN: Dict = {
  title: "The Atlas",
  subtitle: "A map you can drill into — one level at a time.",
  intro:
    "Every branch is a node with a short answer, a longer one, and sources. Nothing is hidden behind a verdict.",
  openIslam: "Open the Islamic atlas",
  openAtlas: "Open the full map",
  backToCompass: "Back to the Compass",
  search: "Search branches",
  searchPlaceholder: "Sunni, Akhbari, Alevi, Mu'tazila…",
  noResults: "Nothing matches that. Try a narrower term.",
  depth: "Depth",
  glance: "Glance",
  brief: "Brief",
  deep: "Deep",
  deepMissing: "A deep dive for this node has not been written yet.",
  deepEndChildren: "This node stops here. The next level is below — pick a branch to keep going.",
  deepEndLeaf: "No further detail is recorded for this branch yet; the sources below are the next step.",
  whySplit: "Why it separates",
  children: "Go deeper",
  childrenHint: "Each of these answers a different question than its parent.",
  siblings: "Same level",
  sources: "Sources",
  alsoKnown: "Also known as",
  era: "Era",
  place: "Where",
  texts: "Key texts",
  figures: "Figures",
  nodes: "nodes",
  living: "living",
  depthLevels: "levels deep",
  countingTitle: "How the count works",
  countingIntro:
    "The number of 'branches' depends entirely on what you count. This map does not decide for you — it shows the arithmetic.",
  savedClaims: "Who claimed to be the saved sect",
  method: "What the scholarship says",
  hadith: "The hadith",
  fallback: "English text shown — this passage is not translated yet.",
  untranslatedBanner:
    "This part of the Atlas has not been translated into Azerbaijani yet — the branch texts are shown in English.",
  descriptive:
    "Descriptive map, not a truth ranking. Labels mix self-description and outside classification; contested cases are marked.",
  kind: "Type",
  status: "Status",
  allTraditions: "Traditions",
  comingSoon: "More traditions will use the same schema.",
  onThisPage: "On this page",
  totalNodes: "Total nodes",
};

const RU: Dict = {
  title: "Атлас",
  subtitle: "Карта, в которую можно углубляться — уровень за уровнем.",
  intro:
    "Каждый узел — ветвь с коротким ответом, подробным и источниками. Ничего не спрятано за вердиктом.",
  openIslam: "Открыть атлас ислама",
  openAtlas: "Открыть полную карту",
  backToCompass: "Назад к Компасу",
  search: "Поиск по ветвям",
  searchPlaceholder: "Суннизм, ахбариты, алевиты, мутазилиты…",
  noResults: "Ничего не найдено. Попробуйте более точный термин.",
  depth: "Глубина",
  glance: "Кратко",
  brief: "Обзор",
  deep: "Подробно",
  deepMissing: "Подробный разбор для этого узла ещё не написан.",
  deepEndChildren: "Этот узел заканчивается здесь. Следующий уровень — ниже: выберите ветвь, чтобы продолжить.",
  deepEndLeaf: "Более подробных сведений об этой ветви пока нет; следующий шаг — источники ниже.",
  whySplit: "Почему отделилось",
  children: "Углубиться",
  childrenHint: "Каждый из этих узлов отвечает на другой вопрос, чем родительский.",
  siblings: "Тот же уровень",
  sources: "Источники",
  alsoKnown: "Также известно как",
  era: "Эпоха",
  place: "Где",
  texts: "Ключевые тексты",
  figures: "Деятели",
  nodes: "узлов",
  living: "живых",
  depthLevels: "уровня вглубь",
  countingTitle: "Как работает подсчёт",
  countingIntro:
    "Число «ветвей» полностью зависит от того, что считать. Эта карта не решает за вас — она показывает арифметику.",
  savedClaims: "Кто называл себя спасённой общиной",
  method: "Что говорит наука",
  hadith: "Хадис",
  fallback: "Показан английский текст — этот фрагмент ещё не переведён.",
  untranslatedBanner:
    "Эта часть Атласа ещё не переведена — тексты ветвей показаны на английском.",
  descriptive:
    "Описательная карта, а не рейтинг истинности. Ярлыки смешивают самоописание и внешнюю классификацию; спорные случаи отмечены.",
  kind: "Тип",
  status: "Статус",
  allTraditions: "Традиции",
  comingSoon: "Другие традиции будут использовать ту же схему.",
  onThisPage: "На этой странице",
  totalNodes: "Всего узлов",
};

const AZ: Dict = {
  title: "Atlas",
  subtitle: "Addım-addım dərinləşə biləcəyiniz xəritə.",
  intro: "Hər qovşaq qısa cavab, geniş izah və mənbələrdən ibarətdir. Heç nə hökm arxasında gizlədilmir.",
  openIslam: "İslam atlasını aç",
  openAtlas: "Tam xəritəni aç",
  backToCompass: "Kompasa qayıt",
  search: "Budaqlarda axtar",
  searchPlaceholder: "Sünni, əxbari, əlovi, mürtəzilə…",
  noResults: "Uyğun nəticə yoxdur. Daha dəqiq termin yoxlayın.",
  depth: "Dərinlik",
  glance: "Qısa",
  brief: "İcmal",
  deep: "Ətraflı",
  deepMissing: "Bu qovşaq üçün ətraflı mətn hələ yazılmayıb.",
  deepEndChildren: "Bu qovşaq burada bitir. Növbəti səviyyə aşağıdadır — davam etmək üçün budaq seçin.",
  deepEndLeaf: "Bu budaq üçün daha ətraflı məlumat hələ qeyd olunmayıb; növbəti addım aşağıdaki mənbələrdir.",
  whySplit: "Nə üçün ayrıldı",
  children: "Dərinləş",
  childrenHint: "Bunların hər biri valideynindən fərqli suala cavab verir.",
  siblings: "Eyni səviyyə",
  sources: "Mənbələr",
  alsoKnown: "Digər adı",
  era: "Dövr",
  place: "Harada",
  texts: "Əsas mətnlər",
  figures: "Şəxsiyyətlər",
  nodes: "qovşaq",
  living: "canlı",
  depthLevels: "səviyyə dərinlik",
  countingTitle: "Say necə işləyir",
  countingIntro:
    "«Budaq» sayı tamamilə nəyi saydığınızdan asılıdır. Bu xəritə sizin üçün qərar vermir — arifmetikanı göstərir.",
  savedClaims: "Özünü xilas olmuş cəmiyyət adlandıranlar",
  method: "Elm nə deyir",
  hadith: "Hədis",
  fallback: "İngilis mətni göstərilir — bu hissə hələ tərcümə olunmayıb.",
  untranslatedBanner:
    "Atlasın bu hissəsi hələ Azərbaycan dilinə tərcümə olunmayıb — budaq mətnləri ingilis dilində göstərilir.",
  descriptive:
    "Təsviri xəritə, həqiqət reytinqi deyil. Etiketlər özünütəsvir və xarici təsnifatı qarışdırır; mübahisəli hallar işarələnib.",
  kind: "Növ",
  status: "Status",
  allTraditions: "Ənənələr",
  comingSoon: "Digər ənənələr də eyni sxemdən istifadə edəcək.",
  onThisPage: "Bu səhifədə",
  totalNodes: "Ümumi qovşaq",
};

const DICTS: Record<AtlasLang, Dict> = { en: EN, ru: RU, az: AZ };

export function at(key: string, lang: AtlasLang): string {
  return DICTS[lang]?.[key] ?? EN[key] ?? key;
}

const KIND_LABELS: Record<BranchKind, Record<AtlasLang, string>> = {
  tradition: { en: "Tradition", ru: "Традиция", az: "Ənənə" },
  denomination: { en: "Denomination", ru: "Конфессия", az: "Konfessiya" },
  school: { en: "School of law", ru: "Правовая школа", az: "Hüquq məktəbi" },
  creed: { en: "School of creed", ru: "Школа вероучения", az: "Aqidə məktəbi" },
  order: { en: "Sufi order", ru: "Суфийский орден", az: "Sufi ordeni" },
  movement: { en: "Movement", ru: "Движение", az: "Hərəkat" },
  current: { en: "Current", ru: "Течение", az: "Cərəyan" },
  offshoot: { en: "Offshoot", ru: "Ответвление", az: "Qol" },
};

const STATUS_LABELS: Record<BranchStatus, Record<AtlasLang, string>> = {
  extant: { en: "Living", ru: "Живая", az: "Canlı" },
  extinct: { en: "Extinct", ru: "Исчезла", az: "Nəsli kəsilib" },
  contested: { en: "Contested", ru: "Спорная", az: "Mübahisəli" },
  separate: { en: "Separate religion", ru: "Отдельная религия", az: "Ayrı din" },
};

export function kindLabel(kind: BranchKind, lang: AtlasLang): string {
  return KIND_LABELS[kind][lang] ?? KIND_LABELS[kind].en;
}

export function statusLabel(status: BranchStatus, lang: AtlasLang): string {
  return STATUS_LABELS[status][lang] ?? STATUS_LABELS[status].en;
}

// ---------------------------------------------------------------------------
// Era formatter. Era strings are stored in one canonical English form
// ("8th c. CE", "1866 CE", "from 632 CE", "late 19th c. CE") and rendered per
// locale here, so the data never carries three hand-written copies of a date.
// ---------------------------------------------------------------------------

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
  "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];

const AZ_ORD: Record<number, string> = {
  1: "1-ci", 2: "2-ci", 3: "3-cü", 4: "4-cü", 5: "5-ci", 6: "6-cı", 7: "7-ci", 8: "8-ci",
  9: "9-cu", 10: "10-cu", 11: "11-ci", 12: "12-ci", 13: "13-cü", 14: "14-cü", 15: "15-ci",
  16: "16-cı", 17: "17-ci", 18: "18-ci", 19: "19-cu", 20: "20-ci", 21: "21-ci",
};

function roman(n: number): string {
  return ROMAN[n] ?? String(n);
}

function azOrd(n: number): string {
  return AZ_ORD[n] ?? `${n}-ci`;
}

export function eraText(era: string | undefined, lang: AtlasLang): string {
  if (!era) return "";
  if (lang === "en") return era;

  const cent = (n: string, m?: string) => {
    const a = Number(n);
    const b = m ? Number(m) : null;
    if (lang === "ru") {
      if (b !== null) return `${roman(a)}–${roman(b)} вв.`;
      return `${roman(a)} в.`;
    }
    if (b !== null) return `${azOrd(a)}–${azOrd(b)} əsrlər`;
    return `${azOrd(a)} əsr`;
  };

  let m = era.match(/^late (\d+)(?:st|nd|rd|th) c\. CE$/);
  if (m) return lang === "ru" ? `кон. ${roman(Number(m[1]))} в.` : `${azOrd(Number(m[1]))} əsrin sonu`;

  m = era.match(/^from (\d+) CE$/);
  if (m) return lang === "ru" ? `с ${m[1]} г.` : `${m[1]}-ci ildən`;

  m = era.match(/^(\d+)(?:st|nd|rd|th) c\. CE onward$/);
  if (m) return lang === "ru" ? `с ${roman(Number(m[1]))} в.` : `${azOrd(Number(m[1]))} əsrdən`;

  m = era.match(/^(\d+)(?:st|nd|rd|th)–(\d+)(?:st|nd|rd|th) c\. CE$/);
  if (m) return cent(m[1], m[2]);

  m = era.match(/^(\d+)(?:st|nd|rd|th) c\. CE$/);
  if (m) return cent(m[1]);

  m = era.match(/^(\d+) CE onward$/);
  if (m) return lang === "ru" ? `с ${m[1]} г.` : `${m[1]}-ci ildən`;

  m = era.match(/^(\d+)–(\d+) CE$/);
  if (m) return lang === "ru" ? `${m[1]}–${m[2]} гг.` : `${m[1]}–${m[2]}-ci illər`;

  m = era.match(/^(\d+) CE$/);
  if (m) return lang === "ru" ? `${m[1]} г.` : `${m[1]}-ci il`;

  return era;
}
