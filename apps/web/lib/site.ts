/** La URL pública del sitio: la que va en los metadatos y en el código para insertar la regla en otra página. */
export function siteUrl(): string {
  return (
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, "");
}

/** Alto sugerido del iframe: entra la cifra, el agua con su texto y los botones del período. */
export const EMBED_HEIGHT = 560;

export function embedSnippet(base: string, slug: string, name: string): string {
  return `<iframe src="${base}/${slug}/embed" title="Altura del río en ${name}" width="100%" height="${EMBED_HEIGHT}" style="border:0;max-width:480px" loading="lazy"></iframe>`;
}
