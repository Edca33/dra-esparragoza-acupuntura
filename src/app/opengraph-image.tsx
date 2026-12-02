import { ImageResponse } from "next/og";

export const alt = "Dra. Esparragoza — Acupuntura y medicina tradicional china en Bogotá";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Descarga la fuente de títulos en un formato que ImageResponse entiende (ttf).
// Si falla (sin red al compilar), se usa la fuente por defecto.
async function loadFont(family: string, weight: number, italic = false) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:ital,wght@${italic ? 1 : 0},${weight}`, {
        headers: { "User-Agent": "Mozilla/4.0" }, // fuerza ttf en lugar de woff2
      })
    ).text();
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Imagen de vista previa al compartir el enlace (WhatsApp, Instagram, Facebook…)
export default async function OpengraphImage() {
  const [regular, italic] = await Promise.all([
    loadFont("Cormorant Garamond", 500),
    loadFont("Cormorant Garamond", 500, true),
  ]);
  const fonts = [
    regular && { name: "Cormorant", data: regular, style: "normal" as const, weight: 500 as const },
    italic && { name: "Cormorant", data: italic, style: "italic" as const, weight: 500 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 500 }[];
  const serif = fonts.length ? "Cormorant" : undefined;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fdf8f2" }}>
        <div style={{ width: 720, height: "100%", background: "#860d0d", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", color: "#fdf8f2" }}>
          <div style={{ fontSize: 22, letterSpacing: 8, color: "#ffd873" }}>ACUPUNTURA · MEDICINA TRADICIONAL CHINA</div>
          <div style={{ fontSize: 92, marginTop: 28, lineHeight: 1, fontFamily: serif }}>Dra. Esparragoza</div>
          <div style={{ fontSize: 44, marginTop: 24, fontStyle: "italic", color: "#f6ede1", fontFamily: serif }}>Médica especialista. Agenda tu cita.</div>
          <div style={{ width: 96, height: 2, background: "#ffd873", marginTop: 40 }} />
          <div style={{ fontSize: 24, marginTop: 28, color: "#ecdfcd" }}>Usaquén · Bogotá</div>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#f6ede1" }}>
          <div style={{ width: 300, height: 400, borderRadius: "150px 150px 0 0", background: "linear-gradient(#fdf8f2, #b7c9a8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 220, fontStyle: "italic", color: "#860d0d", fontFamily: serif }}>
            E
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
