import { notFound } from "next/navigation";
import { getStationPage } from "@/lib/data";
import { Hero } from "./Hero";
import { Logo } from "./Logo";

/**
 * La regla sola, para que otras páginas la muestren en un iframe. Se actualiza sola (AutoRefresh del layout)
 * y, si Prefectura deja de publicar, lo dice igual que la página: un diario la deja puesta meses sin mirarla.
 * Los links abren el sitio en otra pestaña: dentro del recuadro no hay lugar para el resto.
 */
export async function EmbedView({ slug }: { slug: string }) {
  const page = await getStationPage(slug);
  if (!page) notFound();
  const { station, series, from, to, yearMax } = page;
  const href = station.slug === "victoria" ? "/" : `/${station.slug}`;
  return (
    <div className="embed">
      <header className="topbar">
        <a href={href} target="_blank" rel="noopener" className="home" aria-label={`Ver el río en ${station.name} en el sitio completo`}>
          <Logo />
        </a>
        <a href={href} target="_blank" rel="noopener" className="embed-more">
          Ver más ↗
        </a>
      </header>
      <h1 className="sr-only">Altura del río en {station.name}</h1>
      <Hero station={station} series={series} from={from} to={to} yearMax={yearMax} />
    </div>
  );
}
