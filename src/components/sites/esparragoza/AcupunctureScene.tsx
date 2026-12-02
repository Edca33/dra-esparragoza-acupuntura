"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL = "/sites/esparragoza/acupuntura.glb";
/** Color del recuadro detrás del objeto: el vidrio lo refracta, así que debe coincidir con el fondo. */
const BACKDROP = "#f6ede1";

/**
 * Aguja de acupuntura (metal) y ventosas (vidrio) en 3D, girando despacio.
 * Escena propia con three.js: vidrio con transmisión real y metal con reflejos de un estudio.
 * Solo dibuja mientras está en pantalla y respeta "reducir movimiento".
 */
export function AcupunctureScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
    } catch {
      return; // sin WebGL: el recuadro queda vacío, no rompe la página
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y";
    canvas.setAttribute("aria-hidden", "true");
    el.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BACKDROP);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const key = new THREE.DirectionalLight("#fff6ea", 2.2);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#ffd873", 1.2);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 1.1, 8.2);
    camera.lookAt(0, 0, 0);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const glass = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.02,
      transmission: 1,
      thickness: 0.2,
      ior: 1.5,
      attenuationColor: new THREE.Color("#e9d9c2"),
      attenuationDistance: 6,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      specularIntensity: 1,
      envMapIntensity: 1.6,
      side: THREE.DoubleSide,
    });
    const steel = new THREE.MeshStandardMaterial({ color: "#dcdfe3", metalness: 1, roughness: 0.18 });
    const copper = new THREE.MeshStandardMaterial({ color: "#c98a5a", metalness: 1, roughness: 0.32 });

    const loader = new GLTFLoader();
    let disposed = false;
    loader.load(MODEL, (gltf) => {
      if (disposed) return;
      const root = gltf.scene;
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const old = mesh.material as THREE.Material;
        mesh.material = mesh.name.includes("ventosas") ? glass : mesh.name.includes("mango") ? copper : steel;
        old.dispose();
      });
      // Encuadre: el lado más largo ocupa ~3.6 unidades
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      root.position.sub(center);
      const s = 3.6 / Math.max(size.x, size.y, size.z);
      pivot.scale.setScalar(s);
      pivot.add(root);
      draw();
    });

    let width = 0;
    let height = 0;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // En recuadros angostos (celular) alejamos la cámara para que no se corte.
      camera.position.z = w / h < 0.9 ? 9.4 : 8.2;
      camera.updateProjectionMatrix();
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    function draw() {
      renderer.render(scene, camera);
    }

    let raf = 0;
    let visible = false;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      pivot.rotation.y = t * 0.45;
      pivot.position.y = Math.sin(t * 1.2) * 0.08;
      pivot.rotation.z = Math.sin(t * 0.7) * 0.04;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(tick);
      else draw();
    });
    io.observe(el);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) mesh.geometry.dispose();
      });
      [glass, steel, copper].forEach((m) => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={host} className={`relative ${className}`} />;
}
