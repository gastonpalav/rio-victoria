import type { Metadata } from "next";
import { EmbedView } from "@/components/EmbedView";
import { stationMetadata } from "@/lib/meta";

export function generateStaticParams() {
  return [{ slug: "victoria" }, { slug: "parana" }, { slug: "rosario" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // La versión para insertar no compite en los buscadores con la página del puerto.
  return { ...(await stationMetadata(slug, `/${slug}`)), robots: { index: false } };
}

export default async function EmbedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EmbedView slug={slug} />;
}
