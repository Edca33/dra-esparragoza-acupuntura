"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MLMap, Marker, Popup, GeoJSONSource } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { coords as clinicCoords, doctor, links } from "./content";

const CENTER: [number, number] = [clinicCoords.lng, clinicCoords.lat];

// ── Rutas reales por las calles ───────────────────────────────────────────
// Servidor OSRM público de OpenStreetMap Alemania (FOSSGIS): gratis, sin clave, con CORS.
type Mode = "car" | "foot" | "bike";
type Route = { meters: number; seconds: number; coords: [number, number][] };

const MODES: Record<Mode, { label: string; path: string; gmaps: string }> = {
  car: { label: "Carro", path: "routed-car/route/v1/driving", gmaps: "driving" },
  foot: { label: "A pie", path: "routed-foot/route/v1/foot", gmaps: "walking" },
  bike: { label: "Bici", path: "routed-bike/route/v1/bike", gmaps: "bicycling" },
};

async function fetchRoute(mode: Mode, from: [number, number]): Promise<Route | null> {
  try {
    const url = `https://routing.openstreetmap.de/${MODES[mode].path}/${from[0]},${from[1]};${CENTER[0]},${CENTER[1]}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
    const data = await res.json();
    if (data.code !== "Ok" || !data.routes?.length) return null;
    const r = data.routes[0];
    return { meters: r.distance, seconds: r.duration, coords: r.geometry.coordinates };
  } catch {
    return null;
  }
}

function haversineKm([lng1, lat1]: [number, number], [lng2, lat2]: [number, number]) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

const formatKm = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace(".", ",")} km`);

function formatTime(seconds: number) {
  const min = Math.max(1, Math.round(seconds / 60));
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const rest = min % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}

// Contorno aproximado del Edificio Zentai (bbox de OpenStreetMap) para resaltarlo en 3D
const ZENTAI: GeoJSON.Feature = {
  type: "Feature",
  properties: {},
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-74.0532524, 4.7048469],
      [-74.0530547, 4.7048469],
      [-74.0530547, 4.7051183],
      [-74.0532524, 4.7051183],
      [-74.0532524, 4.7048469],
    ]],
  },
};

const popupHtml = `
  <div class="clinic-popup">
    <p class="clinic-popup__eyebrow">Consultorio</p>
    <p class="clinic-popup__title">Edificio Zentai</p>
    <p class="clinic-popup__addr">${doctor.address}<br/>${doctor.neighborhood} · ${doctor.city}</p>
    <div class="clinic-popup__links">
      <a href="${links.directions}" target="_blank" rel="noopener noreferrer">Google Maps</a>
      <a href="${links.waze}" target="_blank" rel="noopener noreferrer">Waze</a>
    </div>
  </div>`;

/**
 * Copia el canvas WebGL del mapa a un <img> superpuesto (máx. ~8 veces por segundo).
 * Hace falta cuando el mapa vive dentro de un html-in-canvas (efectos de Canvas UI), que no pinta otros <canvas>.
 * Devuelve `schedule` (llamar en cada "render" del mapa) y `stop`.
 */
function mirrorToImage(canvas: HTMLCanvasElement) {
  const img = document.createElement("img");
  img.alt = "";
  img.setAttribute("aria-hidden", "true");
  img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  canvas.insertAdjacentElement("afterend", img);
  let url = "";
  let timer = 0;
  let last = 0;
  let stopped = false;
  const capture = () => {
    timer = 0;
    last = performance.now();
    canvas.toBlob((blob) => {
      if (!blob || stopped) return;
      const prev = url;
      url = URL.createObjectURL(blob);
      img.onload = () => {
        if (prev) URL.revokeObjectURL(prev);
      };
      img.src = url;
    });
  };
  return {
    schedule() {
      if (timer || stopped) return;
      timer = window.setTimeout(capture, Math.max(0, 120 - (performance.now() - last)));
    },
    stop() {
      stopped = true;
      clearTimeout(timer);
      img.remove();
      if (url) URL.revokeObjectURL(url);
    },
  };
}

export function ClinicMap() {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const marker = useRef<Marker | null>(null);
  const popup = useRef<Popup | null>(null);
  const orbiting = useRef(true);
  const [ready, setReady] = useState(false);
  const [locating, setLocating] = useState(false);
  const [is3d, setIs3d] = useState(true);
  // Ruta real desde la ubicación del visitante
  const [origin, setOrigin] = useState<[number, number] | null>(null);
  const [routes, setRoutes] = useState<Partial<Record<Mode, Route | null>>>({});
  const [mode, setMode] = useState<Mode>("car");
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let io: IntersectionObserver | null = null;
    let stopMirror: (() => void) | null = null;

    const init = async () => {
      const ml = await import("maplibre-gl");
      if (cancelled || !el.current || map.current) return;
      ml.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
      // Dentro de un efecto de Canvas UI (html-in-canvas) los <canvas> no se pintan: copiamos el mapa a un <img>.
      const inHtmlCanvas = Boolean(el.current.closest("canvas"));

      const m = new ml.Map({
        container: el.current,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: CENTER,
        zoom: 14,
        pitch: 0,
        bearing: 0,
        scrollZoom: false, // se activa al hacer clic, para no atrapar el scroll de la página
        attributionControl: { compact: true },
        canvasContextAttributes: { antialias: true, preserveDrawingBuffer: inHtmlCanvas },
      });
      map.current = m;
      if (inHtmlCanvas) {
        const mirror = mirrorToImage(m.getCanvas());
        m.on("render", mirror.schedule);
        stopMirror = mirror.stop;
      }
      m.addControl(new ml.NavigationControl({ visualizePitch: true }), "bottom-right");

      // Pin con la marca
      const pin = document.createElement("div");
      pin.className = "clinic-pin";
      pin.innerHTML = `<span class="clinic-pin__pulse"></span><span class="clinic-pin__dot"><span>E</span></span><span class="clinic-pin__stem"></span>`;
      popup.current = new ml.Popup({ offset: 34, closeButton: false, focusAfterOpen: false, maxWidth: "260px", className: "clinic-popup-wrap" }).setHTML(popupHtml);
      marker.current = new ml.Marker({ element: pin, anchor: "bottom" }).setLngLat(CENTER).setPopup(popup.current).addTo(m);

      // El velo se quita con el primer cuadro dibujado, sin esperar a que carguen todas las teselas
      m.once("render", () => setReady(true));

      const safe = (fn: () => void) => {
        try { fn(); } catch (err) { console.warn("[mapa]", err); }
      };

      m.once("style.load", () => {
        // Edificios en tonos cálidos
        safe(() => {
          if (!m.getLayer("building-3d")) return;
          m.setPaintProperty("building-3d", "fill-extrusion-color", [
            "interpolate", ["linear"], ["coalesce", ["get", "render_height"], 0],
            0, "#f3e9dc", 30, "#e7d6c2", 80, "#d8c1a8",
          ]);
          m.setPaintProperty("building-3d", "fill-extrusion-opacity", 0.92);
        });
        // Zentai resaltado en borgoña
        safe(() => {
          m.addSource("zentai", { type: "geojson", data: ZENTAI });
          m.addLayer({
            id: "zentai-3d",
            type: "fill-extrusion",
            source: "zentai",
            paint: { "fill-extrusion-color": "#860d0d", "fill-extrusion-height": 34, "fill-extrusion-base": 0, "fill-extrusion-opacity": 0.95 },
          });
        });
        safe(() => m.setSky({ "sky-color": "#fdf8f2", "horizon-color": "#f6ede1", "sky-horizon-blend": 0.6 }));

        // Vuelo de entrada cuando el mapa aparece en pantalla, luego órbita lenta
        io = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          io?.disconnect();
          m.flyTo({ center: CENTER, zoom: 17, pitch: 62, bearing: -25, offset: [0, 140], duration: 3800, essential: true });
          m.once("moveend", () => {
            if (popup.current && !popup.current.isOpen()) marker.current?.togglePopup();
            const orbit = () => {
              if (!orbiting.current) return;
              m.setBearing(m.getBearing() + 0.035);
              raf = requestAnimationFrame(orbit);
            };
            if (!inHtmlCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) orbit();
          });
        }, { threshold: 0.35 });
        io.observe(el.current!);
      });

      // Cualquier interacción detiene la órbita
      const stop = () => { orbiting.current = false; cancelAnimationFrame(raf); };
      m.on("mousedown", stop);
      m.on("touchstart", stop);
      m.on("click", () => m.scrollZoom.enable());
      m.getCanvas().addEventListener("mouseleave", () => m.scrollZoom.disable());
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        init();
      },
      { rootMargin: "800px 0px" }
    );
    if (el.current) near.observe(el.current);

    return () => {
      cancelled = true;
      near.disconnect();
      cancelAnimationFrame(raf);
      io?.disconnect();
      stopMirror?.();
      map.current?.remove();
      map.current = null;
    };
  }, []);

  function recenter() {
    orbiting.current = false;
    map.current?.flyTo({ center: CENTER, zoom: 17.2, pitch: 62, bearing: -25, offset: [0, 140], duration: 1800 });
    if (popup.current && !popup.current.isOpen()) marker.current?.togglePopup();
  }

  function toggle3d() {
    orbiting.current = false;
    const next = !is3d;
    setIs3d(next);
    map.current?.easeTo({ pitch: next ? 62 : 0, bearing: next ? -25 : 0, duration: 1200 });
  }

  const meMarker = useRef<Marker | null>(null);

  async function locateMe() {
    if (!map.current) return;
    if (!navigator.geolocation) {
      setGeoError("Tu navegador no permite compartir la ubicación.");
      return;
    }
    orbiting.current = false;
    setGeoError(null);
    setLocating(true);
    const ml = await import("maplibre-gl");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const m = map.current!;
        const me: [number, number] = [pos.coords.longitude, pos.coords.latitude];
        meMarker.current?.remove();
        const dot = document.createElement("div");
        dot.className = "me-dot";
        meMarker.current = new ml.Marker({ element: dot }).setLngLat(me).addTo(m);
        // Cerramos la tarjeta del consultorio para que no tape la ruta (se reabre tocando el pin)
        if (popup.current?.isOpen()) marker.current?.togglePopup();
        setOrigin(me);
        setRoutes({});
        setLocating(false);
        // Las tres rutas en paralelo; cada una aparece en cuanto llega
        (Object.keys(MODES) as Mode[]).forEach(async (md) => {
          const r = await fetchRoute(md, me);
          setRoutes((prev) => ({ ...prev, [md]: r }));
        });
      },
      (err) => {
        setLocating(false);
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Necesitamos permiso de ubicación. Actívalo en el candado de la barra de direcciones."
            : "No pudimos obtener tu ubicación. Inténtalo de nuevo."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  // Dibuja la ruta del modo elegido (o la línea recta si el servicio de rutas no respondió)
  const current = routes[mode];
  useEffect(() => {
    const m = map.current;
    if (!m || !origin || current === undefined) return;
    (async () => {
      const ml = await import("maplibre-gl");
      const coords = current ? current.coords : [origin, CENTER];
      const data: GeoJSON.Feature = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: coords } };
      if (m.getSource("route")) {
        (m.getSource("route") as GeoJSONSource).setData(data);
      } else {
        m.addSource("route", { type: "geojson", data });
        m.addLayer({ id: "route-casing", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fdf8f2", "line-width": 8 } });
        m.addLayer({ id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#860d0d", "line-width": 4 } });
      }
      m.setPaintProperty("route", "line-dasharray", current ? [1, 0] : [1.5, 2]);
      const bounds = coords.reduce((b, c) => b.extend(c as [number, number]), new ml.LngLatBounds(origin, origin));
      m.fitBounds(bounds, { padding: { top: 90, bottom: 190, left: 60, right: 60 }, pitch: 40, bearing: 0, duration: 1800 });
    })();
  }, [current, origin]);

  const gmapsDir = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${origin[1]},${origin[0]}&destination=${clinicCoords.lat},${clinicCoords.lng}&travelmode=${MODES[mode].gmaps}`
    : links.directions;
  const straightKm = origin ? haversineKm(origin, CENTER) : 0;

  const btn =
    "min-h-10 sm:min-h-11 inline-flex items-center bg-cream-100/95 backdrop-blur text-wine border border-ink/15 px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase font-semibold hover:bg-sun transition-colors shadow-sm cursor-pointer";

  return (
    <div className="relative h-full min-h-[420px] overflow-hidden">
      <div ref={el} style={{ position: "absolute", inset: 0 }} aria-label="Mapa 3D interactivo del consultorio" />

      {/* Velo mientras carga el estilo */}
      <div className={`absolute inset-0 bg-cream-200 flex items-center justify-center transition-opacity duration-700 pointer-events-none ${ready ? "opacity-0" : "opacity-100"}`}>
        <span className="text-[11px] tracking-[0.3em] uppercase text-ink-soft animate-pulse">Cargando mapa…</span>
      </div>

      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-10 flex flex-wrap gap-1.5 sm:gap-2">
        <button onClick={recenter} className={btn}>Ver consultorio</button>
        <button onClick={toggle3d} className={btn}>{is3d ? "Vista 2D" : "Vista 3D"}</button>
        <button onClick={locateMe} className={btn} disabled={locating}>
          {locating ? "Ubicando…" : "¿Qué tan lejos estoy?"}
        </button>
        <a href={links.directions} target="_blank" rel="noopener noreferrer" className={`${btn} max-sm:!hidden !bg-wine !text-cream-100 !border-wine hover:!bg-ink`}>
          Cómo llegar
        </a>
      </div>

      {origin && (
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[340px] z-10 bg-wine text-cream-100 shadow-lg animate-swap">
          <div className="flex border-b border-cream-100/15" role="tablist" aria-label="Medio de transporte">
            {(Object.keys(MODES) as Mode[]).map((md) => (
              <button
                key={md}
                role="tab"
                aria-selected={mode === md}
                onClick={() => setMode(md)}
                className={`flex-1 py-2.5 text-[11px] tracking-[0.18em] uppercase transition-colors ${mode === md ? "bg-cream-100/10 text-sun" : "text-cream-100/70 hover:text-cream-100"}`}
              >
                {MODES[md].label}
              </button>
            ))}
          </div>
          <div className="px-5 py-4" aria-live="polite">
            {current === undefined ? (
              <p className="py-3 text-sm text-cream-100/80 animate-pulse">Calculando ruta…</p>
            ) : current ? (
              <>
                <span className="block text-[10px] tracking-[0.25em] uppercase text-sun">Distancia por la ruta</span>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl">{formatKm(current.meters / 1000)}</span>
                  <span className="text-cream-100/90">≈ {formatTime(current.seconds)}</span>
                </div>
                {mode === "car" && <p className="text-[11px] text-cream-100/70 mt-1">Tiempo estimado sin tráfico.</p>}
              </>
            ) : (
              <>
                <span className="block text-[10px] tracking-[0.25em] uppercase text-sun">Distancia en línea recta</span>
                <span className="font-display text-4xl">{formatKm(straightKm)}</span>
                <p className="text-[11px] text-cream-100/70 mt-1">No pudimos calcular la ruta en este momento.</p>
              </>
            )}
            <a
              href={gmapsDir}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[11px] tracking-[0.18em] uppercase border-b border-cream-100/40 pb-0.5 hover:text-sun hover:border-sun transition-colors"
            >
              {mode === "car" ? "Ver con tráfico real en Google Maps →" : "Abrir ruta en Google Maps →"}
            </a>
          </div>
        </div>
      )}

      {geoError && !origin && (
        <p role="alert" className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-10 bg-ink/90 text-cream-100 text-sm px-4 py-3 animate-swap">
          {geoError}
        </p>
      )}

      <p className={`pointer-events-none absolute bottom-4 left-4 z-10 bg-ink/75 text-cream-100 text-xs px-3 py-1.5 rounded-full whitespace-nowrap ${origin || geoError ? "hidden" : "hidden sm:block"}`}>
        Arrastra para mover · clic derecho para girar
      </p>
    </div>
  );
}
