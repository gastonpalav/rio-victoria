// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { EmbedCode } from "@/components/EmbedCode";
import { embedSnippet } from "@/lib/site";
import nextConfig from "../next.config";

afterEach(cleanup);

describe("código para insertar la regla", () => {
  it("apunta a la versión para iframe del puerto, con título para lectores de pantalla", () => {
    const s = embedSnippet("https://ejemplo.ar", "victoria", "Victoria");
    expect(s).toContain('src="https://ejemplo.ar/victoria/embed"');
    expect(s).toContain('title="Altura del río en Victoria"');
    expect(s).toMatch(/^<iframe [^>]*><\/iframe>$/);
  });
  it("queda a la vista para copiarlo a mano", () => {
    const { container } = render(<EmbedCode snippet="<iframe></iframe>" name="Victoria" />);
    expect(container.querySelector("textarea")?.value).toBe("<iframe></iframe>");
  });
});

describe("quién puede meter el sitio en un iframe", () => {
  it("solo la versión /embed se deja insertar; el resto del sitio, no", async () => {
    const rules = await nextConfig.headers!();
    const csp = (path: string) => {
      let v: string | undefined;
      for (const r of rules) {
        const re = new RegExp("^" + r.source.replace("/:path*", "(/.*)?").replace(/:\w+/g, "[^/]+") + "$");
        if (re.test(path)) v = r.headers.find((h) => h.key === "Content-Security-Policy")?.value ?? v;
      }
      return v;
    };
    expect(csp("/victoria/embed")).toBe("frame-ancestors *");
    expect(csp("/victoria")).toBe("frame-ancestors 'self'");
    expect(csp("/")).toBe("frame-ancestors 'self'");
  });
});
