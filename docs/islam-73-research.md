# The 73 branches of Islam — research note and upgrade plan

Prepared 2026-12-04 for the Ontological Compass (v1.4.1 → v3.1.0).
Scope: what the "73" claim actually is, what the branches are, and how to represent
them without turning a philosophy tool into a polemic.

---

## 1. The short answer

There is no census of 73 branches. "73" comes from a hadith — a reported saying of
Muhammad — that Muslims *will* split into 73 sects, with one saved. The number is
theological and rhetorical before it is statistical. Classical authors who accepted it
either (a) forced their taxonomy to total exactly 73, or (b) read 73 as hyperbole for
"many" and refused to limit the count. Modern scholarship on the genre (Gömbeyaz 2018)
documents both moves and the distortions the first one produces.

So the Compass should not ship "the 73 branches" as a factual list. It should ship:

1. a **living atlas** of actual branches, schools and movements, with status
   (extant / extinct / contested / separate religion) and sources;
2. a **"73" lens** that explains the hadith, shows how different authors counted, and
   lets the user see the number dissolve into choices;
3. a **depth ladder** so a curious user can go from one sentence to primary sources
   without ever leaving the map.

That is both more accurate and a better product than a flat list.

## 2. What the hadith says, and who doubts it

The best-known version (Sunan Ibn Majah 3992; closely Jamiʿ at-Tirmidhi 2640; Abu
Dawud 4597) has Jews dividing into 71 groups, Christians into 72, and Muslims into 73,
with one group in Paradise and the rest in Hell. Wording varies across narrations —
some mention only Jews, some only Muslims — which is itself part of the transmission
problem.

- **Who claimed to be the saved sect.** Al-Malati, al-Baghdadi, al-Isfara'ini and
  al-Shahrastani said Sunnis; the Ismaili Abu Tammam al-Khawarizmi said Ismailis; the
  Muʿtazili Qadi ʿAbd al-Jabbar said Muʿtazilis. The hadith has functioned as a
  legitimacy instrument, not a description.
- **Who rejected it.** Ibn Hazm (d. 1064) judged it inauthentic; Ibn al-Wazir al-Yamani
  (d. 1436) noted that Bukhari and Muslim omitted it because of contradictions in the
  text; some contemporary scholars (e.g. al-Ninowy) call it weak or fabricated.
- **Sufi readings.** Where Sufis accept it, salvation is tied to a spiritual state
  rather than membership in a faction — Hallaj is cited as seeing all religions as
  branches of one tree.

Product consequence: present the hadith as a **claim with a transmission history**,
never as a header ("Islam has 73 sects"). Show the variants and the disagreement in one
panel; do not adjudicate.

## 3. How the classical enumerations worked

- **al-Ashʿari (d. 936), *Maqalat al-Islamiyyin*** — catalogues the factions of his time
  by doctrine, without forcing a total.
- **al-Baghdadi (d. 1037), *al-Farq bayn al-Firaq*** — the classic Sunni heresiography;
  organises 72/73 deviant factions around the saved community.
- **al-Shahrastani (d. 1153), *al-Milal wa al-Nihal*** — written c. 1127–28, and
  unusually non-polemical for the genre. Six major divisions (Muʿtazila, Jabriyya,
  Sifatiyya, Khawarij, Murji'a, Shia), each with subdivisions, plus non-Muslim
  religions. A useful structural model: **division → school → sub-school**.
- **Ibn Hazm (d. 1064), *al-Fasl*** — counts by different criteria and rejects the
  hadith's authenticity, which lets him refuse the 73 frame entirely.
- **Gömbeyaz (2018)** shows the mechanism: authors who took 73 literally padded or
  merged categories to hit the number; authors who read it as *kathra* (multitude)
  did not. The list is shaped by the target number — exactly the failure mode a
  compass must avoid.

## 4. What actually exists today

Demography first (Pew-derived, via the standard survey literature): Sunni ~87–90%,
Shia ~10–13%, Ibadi and others <1%. But "branch" is counted on at least five
incommensurable axes:

| Axis | Examples | Counts as a "branch"? |
|---|---|---|
| Confessional family | Sunni, Shia, Ibadi | usually yes |
| Jurisprudence (fiqh) | Hanafi, Maliki, Shafiʿi, Hanbali, Zahiri, Jaʿfari | sometimes |
| Theology (ʿaqida) | Ashʿari, Maturidi, Athari, Muʿtazili | sometimes |
| Polity / authority | Twelver Usuli vs Akhbari, Zaydi imamate, Khariji | yes, inside families |
| Practice / lineage | Sufi orders (Qadiri, Naqshbandi…), Alevi-Bektashi | contested — orders cut across families |

Living families and their main subdivisions (the atlas backbone):

- **Sunni** — Hanafi, Maliki, Shafiʿi, Hanbali, Zahiri (small/revival); Ashʿari,
  Maturidi, Athari creeds; Salafi/Wahhabi, Deobandi, Barelvi, Ahl-i Hadith; Islamist
  movements (Muslim Brotherhood, Jamaat-e-Islami, Hizb ut-Tahrir); modernism.
- **Shia** — Twelver (Usuli, Akhbari, Shaykhi), Ismaili (Nizari; Mustaʿli → Dawoodi,
  Sulaymani, Alavi Bohra), Zaydi, Alevi-Bektashi, Alawite (Nusayri).
- **Ibadi** — the only surviving Khariji-derived branch: Oman, Mzab, Nafusa, Djerba.
- **Khariji (extinct)** — Azariqa, Najdat, Sufriyya, Haruriyya; the name survives
  mostly as a polemical label.
- **Muʿtazila** — extinct as a school, influential as a rationalist method; neo-
  Muʿtazili ideas circulate today.
- **Early theological currents** — Murji'a (Karamiyya, Sawbaniyya), Qadariyya,
  Jabriyya, Jahmiyya, Batiniyya.
- **Sufism** — a dimension and a set of orders, not a sect; the atlas marks it as
  "transversal" with a parent link rather than forcing it under Sunni or Shia.
- **Modern movements** — Ahmadiyya (Qadiani, Lahori), Quranism, Nation of Islam,
  Moorish Science Temple, Mahdavia, non-denominational Muslims.
- **Offshoots and separate religions** — Druze, Baha'i (from Babism), and the Ghulat
  fringe (Alawites are the surviving case). Self-identification decides "separate":
  Druze and Baha'i do not identify as Muslims, so they belong on the map as
  neighbours, not as branches.

## 5. Design principles for the upgrade

1. **Map, not list.** A tree/DAG with 4 levels (tradition → family → branch → school),
   every node addressable by URL, every edge explained ("split over X").
2. **Status is data.** `extant | extinct | contested | separate`. Extinct branches are
   shown, greyed, with dates — they are the best evidence that the count is historical.
3. **Depth ladder.** Three authored tiers per node: *glance* (one line), *brief* (a
   paragraph), *deep* (history, doctrine, texts, internal debates). Plus sources. The
   user chooses depth; nothing is hidden behind a login.
4. **Say who is counting.** A "How 73 is counted" panel with the hadith, its variants,
   the saved-sect claims, Ibn Hazm's objection, and a live counter of the atlas
   ("this map has N nodes; N₁ extant; N₂ if you count law schools; N₃ if you count
   Sufi orders"). The number becomes a lesson in constructed categories.
5. **Never rank truth.** No "saved sect" field, no orthodoxy badge. Labels are marked
   as self-description or external classification.
6. **Sources per node.** At least one encyclopedia/academic link, primary text where
   relevant. No unsourced claims about living communities.
7. **Compare, don't convert.** A comparison view shows two branches side by side on
   the same axes (succession, law, theology, esotericism, practice).

## 6. What ships in v3.1.0 (this revamp)

- `src/data/atlas/` — typed tree, ~70 nodes, EN + RU authored, AZ falls back to EN
  with a visible badge.
- `/en|ru|az/atlas` — index with the counting panel.
- `/…/atlas/islam/<path>` — node pages with breadcrumbs, depth ladder, siblings,
  children, sources, and a "where this splits" note on every child.
- Wizard: `islam_detail` gains a "Open the full map" call-to-action; terminal results
  link to the nearest atlas node.
- `scripts/validate-atlas.mjs` — fails the build on broken parents, cycles, missing
  sources, duplicate ids, or thin content.
- Research + plan in `docs/` (this file).

Phases after v3.1.0: (2) facet-based quiz instead of flat tradition pickers;
(3) Christianity/Judaism/Hindu/Buddhist atlases on the same schema; (4) reviewed AZ
translations; (5) community source review.

## 7. Risks and how they are handled

- **Sectarian capture.** Neutral wording, no "saved" field, both emic and etic labels,
  and a visible statement that the map is descriptive.
- **False precision.** Dates and counts are approximate and labelled as such; contested
  status is explicit.
- **Content drift.** Sources are inline in data, validated by script; every node has a
  stable id so URLs do not rot when wording changes.
- **Translation quality.** AZ falls back to EN rather than shipping machine text that
  reads as authoritative.

## 8. Sources

- Sunan Ibn Majah 3992 — https://sunnah.com/ibnmajah:3992
- Jamiʿ at-Tirmidhi 2640 — https://sunnah.com/tirmidhi:2640
- "73 Sects (Hadith)" — https://en.wikipedia.org/wiki/73_Sects_(Hadith)
- Kadir Gömbeyaz, "The Influence of the 73 Sects Ḥadīth on the Classification of
  Theological Sects in Islamic Heresiographical Literature", *ULUM* 1/2 (2018), 245–258
  — https://dergipark.org.tr/en/pub/ulum/article/486385
- al-Shahrastani, *al-Milal wa al-Nihal* — https://en.wikipedia.org/wiki/Al-Milal_wa_al-Nihal
- al-Baghdadi, *al-Farq bayn al-Firaq* — https://en.wikipedia.org/wiki/Al-Farq_bayn_al-Firaq
- "Islamic schools and branches" — https://en.wikipedia.org/wiki/Islamic_schools_and_branches
- "List of extinct Shia sects" — https://en.wikipedia.org/wiki/List_of_extinct_Shia_sects
