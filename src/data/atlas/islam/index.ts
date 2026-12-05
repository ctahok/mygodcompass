import type { Branch, LText } from "../types";
import { SUNNI } from "./sunni";
import { SHIA } from "./shia";
import { CURRENTS } from "./currents";
import { SUFISM } from "./sufism";
import { MODERN, OFFSHOOTS } from "./modern";
import { DEEP_TEXT } from "./deep";

const W = (slug: string) => `https://en.wikipedia.org/wiki/${slug}`;

export const ISLAM_ROOT: Branch = {
  id: "islam",
  parentId: null,
  name: { en: "Islam", ru: "Ислам" },
  kind: "tradition",
  status: "extant",
  era: "7th c. CE onward",
  place: { en: "Global", ru: "Весь мир" },
  glance: {
    en: "A monotheistic tradition centred on the Qur'an and the prophethood of Muhammad.",
    ru: "Монотеистическая традиция, сосредоточенная на Коране и пророчестве Мухаммада.",
  },
  brief: {
    en: "About 1.9 billion people identify as Muslim. The tradition's main confessional families — Sunni, Shia, Ibadi — differ first over authority after Muhammad, then over law, theology and practice. This map goes four levels deep and marks what is living, extinct, contested, or a separate religion.",
    ru: "Около 1,9 миллиарда человек считают себя мусульманами. Основные конфессиональные семьи — сунниты, шииты, ибадиты — расходятся прежде всего по вопросу о власти после Мухаммада, затем о праве, богословии и практике. Эта карта идёт на четыре уровня вглубь и отмечает, что живо, что исчезло, что спорно, а что является отдельной религией.",
  },
  deep: {
    en: "Islam emerged in western Arabia in the 7th century and within a century spanned from Iberia to Central Asia. Its internal diversity is not an accident of drift but the product of disputes over succession, the status of sinners, the nature of God's attributes, and the limits of reason in law. The '73 sects' hadith, which frames this atlas, is a claim about that diversity — and the way it has been counted is itself part of the history. Use the counting panel to see how the number changes with the question you ask.",
    ru: "Ислам возник в Западной Аравии в VII веке и за столетие охватил пространство от Иберии до Средней Азии. Его внутреннее разнообразие — не случайный дрейф, а продукт споров о преемстве, статусе грешников, природе атрибутов Бога и пределах разума в праве. Хадис о «73 сектах», задающий рамку этого атласа, — утверждение об этом разнообразии, и то, как его считали, само является частью истории. Панель подсчёта показывает, как число меняется в зависимости от вопроса.",
  },
  sources: [
    { title: "Islam — Wikipedia", url: W("Islam"), kind: "encyclopedia" },
    { title: "Islamic schools and branches — Wikipedia", url: W("Islamic_schools_and_branches"), kind: "encyclopedia" },
  ],
};

/** Every node, root first. Order is stable and drives static path generation. */
export const BRANCHES: Branch[] = [
  ISLAM_ROOT,
  ...SUNNI,
  ...SHIA,
  ...CURRENTS,
  ...SUFISM,
  ...MODERN,
  ...OFFSHOOTS,
].map((b) => (DEEP_TEXT[b.id] && !b.deep ? { ...b, deep: DEEP_TEXT[b.id] } : b));

const INDEX = new Map(BRANCHES.map((b) => [b.id, b]));

export function getBranch(id: string): Branch | undefined {
  return INDEX.get(id);
}

export function childrenOf(id: string): Branch[] {
  return BRANCHES.filter((b) => b.parentId === id || b.extraParentIds?.includes(id));
}

export function pathTo(id: string): Branch[] {
  const out: Branch[] = [];
  let cur = INDEX.get(id);
  const seen = new Set<string>();
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    out.unshift(cur);
    cur = cur.parentId ? INDEX.get(cur.parentId) : undefined;
  }
  return out;
}

export function descendants(id: string): Branch[] {
  const out: Branch[] = [];
  const stack = [id];
  const seen = new Set<string>();
  while (stack.length) {
    const cur = stack.pop()!;
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const child of childrenOf(cur)) {
      out.push(child);
      stack.push(child.id);
    }
  }
  return out;
}

export function depthOf(id: string): number {
  return Math.max(1, pathTo(id).length - 1); // root = 0
}

export function siblingsOf(id: string): Branch[] {
  const node = INDEX.get(id);
  if (!node?.parentId) return [];
  return childrenOf(node.parentId).filter((b) => b.id !== id);
}

export interface AtlasStats {
  total: number;
  extant: number;
  extinct: number;
  contested: number;
  separate: number;
  byKind: Record<string, number>;
  maxDepth: number;
}

export function stats(): AtlasStats {
  const nodes = BRANCHES.filter((b) => b.id !== "islam");
  const byKind: Record<string, number> = {};
  for (const n of nodes) byKind[n.kind] = (byKind[n.kind] ?? 0) + 1;
  return {
    total: nodes.length,
    extant: nodes.filter((n) => n.status === "extant").length,
    extinct: nodes.filter((n) => n.status === "extinct").length,
    contested: nodes.filter((n) => n.status === "contested").length,
    separate: nodes.filter((n) => n.status === "separate").length,
    byKind,
    maxDepth: Math.max(...BRANCHES.map((b) => depthOf(b.id))),
  };
}

/**
 * How the count changes with the question. Every number is computed from the
 * data above, so the panel can never drift from the map.
 */
export interface CountView {
  id: string;
  label: LText;
  count: number;
  note: LText;
}

export function countViews(): CountView[] {
  const nodes = BRANCHES.filter((b) => b.id !== "islam");
  const living = nodes.filter((n) => n.status === "extant" || n.status === "contested");
  const confessionFamilies = nodes.filter((n) => n.kind === "denomination" && n.parentId === "islam");
  const lawAndCreed = nodes.filter((n) => n.kind === "school" || n.kind === "creed");
  const orders = nodes.filter((n) => n.kind === "order");
  const historical = nodes.filter((n) => n.status === "extinct");

  return [
    {
      id: "all",
      label: { en: "Everything on this map", ru: "Всё на этой карте" },
      count: nodes.length,
      note: {
        en: "Every node: families, schools, orders, movements, extinct groups, and the separate religions at the edge.",
        ru: "Все узлы: семьи, школы, ордена, движения, исчезнувшие группы и отдельные религии на краю.",
      },
    },
    {
      id: "living",
      label: { en: "Living branches", ru: "Живые ветви" },
      count: living.length,
      note: {
        en: "Nodes with living adherents, including those whose classification is contested.",
        ru: "Узлы с живыми последователями, включая те, чья классификация спорна.",
      },
    },
    {
      id: "families",
      label: { en: "Confessional families", ru: "Конфессиональные семьи" },
      count: confessionFamilies.length,
      note: {
        en: "Top-level families only: Sunni, Shia, Ibadi, Kharijites. This is the usual 'branches of Islam' count — and it hides almost everything.",
        ru: "Только семьи верхнего уровня: сунниты, шииты, ибадиты, хариджиты. Обычный счёт «ветвей ислама» — и он скрывает почти всё.",
      },
    },
    {
      id: "lawcreed",
      label: { en: "Schools of law and creed", ru: "Школы права и вероучения" },
      count: lawAndCreed.length,
      note: {
        en: "Jurisprudence and theology counted separately. A Hanafi Ash'ari and a Shafi'i Ash'ari are one creed but two legal schools.",
        ru: "Юриспруденция и богословие, посчитанные отдельно. Ханафит-ашарит и шафиит-ашарит — одно вероучение, но две правовые школы.",
      },
    },
    {
      id: "orders",
      label: { en: "Sufi orders", ru: "Суфийские ордена" },
      count: orders.length,
      note: {
        en: "Orders cut across families and are usually excluded from sect counts — yet they shape practice for hundreds of millions.",
        ru: "Ордена пересекают семьи и обычно исключаются из подсчёта сект, но формируют практику сотен миллионов.",
      },
    },
    {
      id: "extinct",
      label: { en: "Extinct groups", ru: "Исчезнувшие группы" },
      count: historical.length,
      note: {
        en: "Documented groups with no organised community today. They are why any list of 'current branches' is a snapshot, not a taxonomy.",
        ru: "Документированные группы без организованной общины сегодня. Именно поэтому любой список «нынешних ветвей» — снимок, а не таксономия.",
      },
    },
  ];
}

/** The hadith and its reception, shown in the counting panel. */
export const COUNTING_CONTEXT = {
  hadith: {
    en: "“My community will split into seventy-three sects; all are in the Fire except one.” — reported in Sunan Ibn Majah 3992 and Jamiʿ at-Tirmidhi 2640, with variants naming 71 groups for Jews and 72 for Christians.",
    ru: "«Моя община разделится на семьдесят три секты; все в Огне, кроме одной». — передано в Сунан Ибн Маджа 3992 и Джами ат-Тирмизи 2640, с вариантами: 71 группа у иудеев и 72 у христиан.",
  },
  savedClaims: [
    {
      en: "Sunni heresiographers (al-Malati, al-Baghdadi, al-Isfara'ini, al-Shahrastani) identified the saved group with Sunni Islam.",
      ru: "Суннитские ересиографы (аль-Малати, аль-Багдади, аль-Исфараини, аш-Шахрастани) отождествляли спасённую группу с суннизмом.",
    },
    {
      en: "The Ismaili author Abu Tammam al-Khawarizmi identified it with Ismailism; the Mu'tazili Qadi Abd al-Jabbar with the Mu'tazila.",
      ru: "Исмаилитский автор Абу Таммам аль-Хаваризми — с исмаилизмом; мутазилитский кади Абд аль-Джаббар — с мутазилитами.",
    },
    {
      en: "Ibn Hazm rejected the hadith as inauthentic; Ibn al-Wazir al-Yamani noted that Bukhari and Muslim omitted it over contradictions in the text.",
      ru: "Ибн Хазм отверг хадис как недостоверный; Ибн аль-Вазир аль-Йамани отметил, что Бухари и Муслим опустили его из-за противоречий в тексте.",
    },
  ],
  method: {
    en: "Gömbeyaz (2018) shows that authors who took 73 literally padded or merged categories to reach the number, while others read it as kathra — 'a great many' — and refused to cap the list. This atlas takes no position on the hadith's authenticity. It counts what is documented and shows you the arithmetic.",
    ru: "Гёмбеяз (2018) показывает: авторы, понимавшие 73 буквально, дополняли или объединяли категории, чтобы дойти до числа, а другие читали его как кясра — «великое множество» — и отказывались ограничивать список. Атлас не выносит суждения о достоверности хадиса. Он считает документированное и показывает арифметику.",
  },
};
