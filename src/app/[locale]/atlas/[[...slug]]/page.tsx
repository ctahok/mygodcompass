import type { Metadata } from "next";
import AtlasPage from "@/components/atlas/AtlasPage";
import { BRANCHES, getBranch, pathTo } from "@/data/atlas/islam";
import { pick } from "@/data/atlas/types";

export const dynamicParams = false;

const LOCALES = ["en", "ru", "az"] as const;

export function generateStaticParams() {
  const params: { locale: string; slug: string[] }[] = [];
  for (const locale of LOCALES) {
    params.push({ locale, slug: [] });
    for (const b of BRANCHES) {
      params.push({ locale, slug: pathTo(b.id).map((p) => p.id) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = slug?.length ? slug[slug.length - 1] : undefined;
  const node = id ? getBranch(id) : undefined;
  if (!node) {
    return {
      title: "The Atlas — The Ontological Compass",
      description: "A map of traditions, branches and schools you can drill into, level by level.",
    };
  }
  const name = pick(node.name, (locale as "en" | "ru" | "az") ?? "en");
  return {
    title: `${name} — Atlas — The Ontological Compass`,
    description: pick(node.glance, (locale as "en" | "ru" | "az") ?? "en"),
  };
}

export default async function AtlasRoute({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale, slug } = await params;
  return <AtlasPage locale={locale} slug={slug ?? []} />;
}
