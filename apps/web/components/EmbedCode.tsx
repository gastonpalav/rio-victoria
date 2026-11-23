"use client";
import { useState } from "react";

/** El código para poner la regla en otra página, listo para copiar. */
export function EmbedCode({ snippet, name }: { snippet: string; name: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Sin permiso para el portapapeles: el código queda a la vista para copiarlo a mano.
    }
  }
  return (
    <details className="embed-code">
      <summary>Poné la regla de {name} en tu página</summary>
      <p>
        Pegá este código en tu sitio. Se actualiza solo y, si Prefectura deja de publicar, lo avisa.
      </p>
      <textarea readOnly value={snippet} rows={4} onFocus={(e) => e.currentTarget.select()} aria-label="Código para insertar" />
      <button type="button" onClick={copy}>
        {copied ? "Copiado" : "Copiar código"}
      </button>
    </details>
  );
}
