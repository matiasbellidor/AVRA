// The AVRA isotype as a 3D object: the two legs of the traced brand mark (components/brand/paths.ts),
// extruded with a soft bevel. Takes the three.js namespace as a parameter so nothing here pulls
// three into a bundle: components/Isotype3D imports three on demand and passes it in.
import type * as T from "three";
import { LEG_BASE, LEG_SIGNAL } from "@/components/brand/paths";

// The paths only use absolute M, C, L and Z. SVG y grows downwards, three.js y upwards.
function shapesFrom(THREE: typeof T, d: string) {
  const sp = new THREE.ShapePath();
  const tok = d.match(/[MCLZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) ?? [];
  let i = 0;
  const n = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    const c = tok[i++];
    if (c === "M") sp.moveTo(n(), -n());
    else if (c === "L") sp.lineTo(n(), -n());
    else if (c === "C") {
      const [a, b, c2, d2, e, f] = [n(), -n(), n(), -n(), n(), -n()];
      sp.bezierCurveTo(a, b, c2, d2, e, f);
    }
  }
  return sp.toShapes(); // three r187: winding (and holes) are detected automatically
}

/** Isotype on a dark ground: Cream leg + Mint leg (brand rule). Centred on the origin, ~170 units wide. */
export function buildIsotype(THREE: typeof T) {
  const group = new THREE.Group();
  // Few subdivisions: the outline is a traced curve with many segments already (3,196 triangles in total).
  const extrude = { depth: 16, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.6, bevelSegments: 2, curveSegments: 5 };
  const legs: [string, T.MeshStandardMaterial][] = [
    [LEG_BASE, new THREE.MeshStandardMaterial({ color: 0xf8f8f6, roughness: 0.42, metalness: 0.05 })],
    [LEG_SIGNAL, new THREE.MeshStandardMaterial({ color: 0x00e676, roughness: 0.32, metalness: 0.05, emissive: 0x00e676, emissiveIntensity: 0.08 })],
  ];
  for (const [d, mat] of legs) group.add(new THREE.Mesh(new THREE.ExtrudeGeometry(shapesFrom(THREE, d), extrude), mat));
  const c = new THREE.Box3().setFromObject(group).getCenter(new THREE.Vector3());
  group.children.forEach((m) => (m as T.Mesh).geometry.translate(-c.x, -c.y, -c.z));
  return group;
}
