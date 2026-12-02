// MapLibre v6 carga su worker relativo a su propio archivo; al empaquetar con Next.js esa ruta
// se pierde. Copiamos el worker y su módulo compartido a /public/maplibre y lo indicamos con setWorkerUrl.
import { cpSync, mkdirSync } from "node:fs";

const src = "node_modules/maplibre-gl/dist";
const dest = "public/maplibre";
mkdirSync(dest, { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) cpSync(`${src}/${f}`, `${dest}/${f}`);
console.log("maplibre worker → public/maplibre");
