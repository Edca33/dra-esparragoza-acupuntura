// Genera public/sites/esparragoza/acupuntura.glb: una aguja de acupuntura (mango en espiral)
// y dos ventosas de vidrio. Modelo propio, hecho con geometría de three.js.
// Uso: node scripts/make-acupuntura-glb.mjs
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { writeFileSync, mkdirSync } from "node:fs";

const prep = (g, m) => {
  g = g.index ? g : g; // geometrías de three ya vienen indexadas salvo excepciones
  g.applyMatrix4(m);
  const keep = new THREE.BufferGeometry();
  keep.setAttribute("position", g.getAttribute("position"));
  keep.setAttribute("normal", g.getAttribute("normal"));
  keep.setIndex(g.index ? g.index : [...Array(g.getAttribute("position").count).keys()]);
  return keep;
};
const M = (...ops) => {
  const m = new THREE.Matrix4();
  for (const o of ops) m.premultiply(o);
  return m;
};
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
const RZ = (a) => new THREE.Matrix4().makeRotationZ(a);
const S = (s) => new THREE.Matrix4().makeScale(s, s, s);

// ── Aguja ──────────────────────────────────────────────
const needleTilt = M(RZ(THREE.MathUtils.degToRad(-22)), T(0.1, 0.05, 0.55));
const shaftLen = 2.7;
const shaft = new THREE.CylinderGeometry(0.06, 0.06, shaftLen, 24, 1, true).translate(0, 0.12 + shaftLen / 2, 0);
const tip = new THREE.ConeGeometry(0.06, 0.16, 24).rotateX(Math.PI).translate(0, 0.06, 0);
// Mango: espiral de alambre alrededor de un núcleo
const y0 = 0.12 + shaftLen;
const handleLen = 0.85;
class Helix extends THREE.Curve {
  getPoint(t) {
    const turns = 16;
    const a = t * turns * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * 0.12, y0 + t * handleLen, Math.sin(a) * 0.12);
  }
}
const coil = new THREE.TubeGeometry(new Helix(), 520, 0.032, 6, false);
const core = new THREE.CylinderGeometry(0.1, 0.1, handleLen, 24).translate(0, y0 + handleLen / 2, 0);
const tail = new THREE.TorusGeometry(0.15, 0.035, 10, 40).translate(0, y0 + handleLen + 0.12, 0);
const metal = mergeGeometries([shaft, tip, core].map((g) => prep(g, needleTilt)));
const handle = mergeGeometries([coil, tail].map((g) => prep(g, needleTilt)));

// ── Ventosas (copa de vidrio con borde grueso) ─────────
const profile = [
  [0.0, 0.7], [0.18, 0.66], [0.31, 0.55], [0.37, 0.36], [0.35, 0.08], [0.33, 0.02], // interior
  [0.36, 0.0], [0.43, 0.0], [0.45, 0.04], // borde
  [0.45, 0.14], [0.48, 0.36], [0.42, 0.6], [0.24, 0.74], [0.0, 0.79], // exterior
].map(([r, y]) => new THREE.Vector2(r, y));
const cupGeo = () => new THREE.LatheGeometry(profile, 64);
const cups = mergeGeometries([
  prep(cupGeo(), M(S(1.0), T(-0.85, 0, 0.0))),
  prep(cupGeo(), M(S(0.78), T(0.85, 0, -0.45))),
]);

// Centrar el conjunto en el origen para que el componente lo encuadre bien.
{
  const box = new THREE.Box3();
  for (const g of [metal, handle, cups]) { g.computeBoundingBox(); box.union(g.boundingBox); }
  const c = box.getCenter(new THREE.Vector3());
  for (const g of [metal, handle, cups]) g.translate(-c.x, -c.y, -c.z);
}

// ── Escritura GLB ──────────────────────────────────────
const meshes = [
  { name: "aguja", geo: metal, mat: { name: "acero", baseColorFactor: [0.45, 0.45, 0.47, 1], metallicFactor: 0.3, roughnessFactor: 0.5 } },
  { name: "mango", geo: handle, mat: { name: "cobre", baseColorFactor: [0.35, 0.22, 0.14, 1], metallicFactor: 0.3, roughnessFactor: 0.55 } },
  { name: "ventosas", geo: cups, mat: { name: "vidrio", baseColorFactor: [0.66, 0.62, 0.58, 1], metallicFactor: 0.0, roughnessFactor: 0.45 } },
];

const chunks = [];
let offset = 0;
const bufferViews = [];
const accessors = [];
const push = (typed, target) => {
  const bytes = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
  const pad = (4 - (bytes.length % 4)) % 4;
  bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length, target });
  chunks.push(bytes, Buffer.alloc(pad));
  offset += bytes.length + pad;
  return bufferViews.length - 1;
};
const gltfMeshes = [];
meshes.forEach(({ name, geo }, i) => {
  geo.computeVertexNormals();
  const pos = new Float32Array(geo.getAttribute("position").array);
  const nor = new Float32Array(geo.getAttribute("normal").array);
  const idx = new Uint32Array(geo.index.array);
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox;
  const pv = push(pos, 34962);
  accessors.push({ bufferView: pv, componentType: 5126, count: pos.length / 3, type: "VEC3", min: [min.x, min.y, min.z], max: [max.x, max.y, max.z] });
  const pa = accessors.length - 1;
  accessors.push({ bufferView: push(nor, 34962), componentType: 5126, count: nor.length / 3, type: "VEC3" });
  const na = accessors.length - 1;
  accessors.push({ bufferView: push(idx, 34963), componentType: 5125, count: idx.length, type: "SCALAR" });
  const ia = accessors.length - 1;
  gltfMeshes.push({ name, primitives: [{ attributes: { POSITION: pa, NORMAL: na }, indices: ia, material: i }] });
});
const bin = Buffer.concat(chunks);
const gltf = {
  asset: { version: "2.0", generator: "make-acupuntura-glb" },
  scene: 0,
  scenes: [{ nodes: meshes.map((_, i) => i) }],
  nodes: meshes.map((m, i) => ({ name: m.name, mesh: i })),
  meshes: gltfMeshes,
  materials: meshes.map(({ mat }) => ({
    name: mat.name,
    doubleSided: true,
    pbrMetallicRoughness: { baseColorFactor: mat.baseColorFactor, metallicFactor: mat.metallicFactor, roughnessFactor: mat.roughnessFactor },
  })),
  accessors,
  bufferViews,
  buffers: [{ byteLength: bin.length }],
};
let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const chunkHead = (len, type) => {
  const b = Buffer.alloc(8);
  b.writeUInt32LE(len, 0);
  b.writeUInt32LE(type, 4);
  return b;
};
const out = Buffer.concat([header, chunkHead(json.length, 0x4e4f534a), json, chunkHead(bin.length, 0x004e4942), bin]);
mkdirSync("public/sites/esparragoza", { recursive: true });
writeFileSync("public/sites/esparragoza/acupuntura.glb", out);
console.log("acupuntura.glb", (out.length / 1024).toFixed(0), "KB");
