import * as THREE from "three";
import type { FrameId } from "@/lib/glasses";
import type { GlassesMaterialSet } from "@/lib/glasses-materials";

type FrameSpec = {
  centerX: number;
  centerY: number;
  halfW: number;
  halfH: number;
  rim: number;
  depth: number;
  bevel: number;
  hingeY: number;
  bridgeY: number;
  acetate: boolean;
  browline?: boolean;
  doubleBridge?: boolean;
};

const SPECS: Record<FrameId, FrameSpec> = {
  rectangle: {
    centerX: 0.0345,
    centerY: -0.002,
    halfW: 0.0255,
    halfH: 0.0165,
    rim: 0.0036,
    depth: 0.0038,
    bevel: 0.0009,
    hingeY: 0.0085,
    bridgeY: 0.0075,
    acetate: true,
  },
  round: {
    centerX: 0.034,
    centerY: -0.002,
    halfW: 0.0235,
    halfH: 0.0225,
    rim: 0.0021,
    depth: 0.0026,
    bevel: 0.0006,
    hingeY: 0.004,
    bridgeY: 0.006,
    acetate: false,
  },
  "cat-eye": {
    centerX: 0.035,
    centerY: -0.001,
    halfW: 0.0255,
    halfH: 0.0195,
    rim: 0.0038,
    depth: 0.0038,
    bevel: 0.0009,
    hingeY: 0.0135,
    bridgeY: 0.0075,
    acetate: true,
  },
  aviator: {
    centerX: 0.035,
    centerY: -0.0055,
    halfW: 0.0265,
    halfH: 0.0225,
    rim: 0.0017,
    depth: 0.0022,
    bevel: 0.00045,
    hingeY: 0.009,
    bridgeY: 0.0065,
    acetate: false,
    doubleBridge: true,
  },
  square: {
    centerX: 0.0345,
    centerY: -0.0025,
    halfW: 0.025,
    halfH: 0.0205,
    rim: 0.004,
    depth: 0.0042,
    bevel: 0.001,
    hingeY: 0.0115,
    bridgeY: 0.0085,
    acetate: true,
  },
  browline: {
    centerX: 0.0345,
    centerY: -0.002,
    halfW: 0.025,
    halfH: 0.0195,
    rim: 0.0016,
    depth: 0.0036,
    bevel: 0.0008,
    hingeY: 0.0105,
    bridgeY: 0.008,
    acetate: true,
    browline: true,
  },
  oval: {
    centerX: 0.034,
    centerY: -0.0015,
    halfW: 0.025,
    halfH: 0.017,
    rim: 0.0027,
    depth: 0.0032,
    bevel: 0.00075,
    hingeY: 0.0055,
    bridgeY: 0.0065,
    acetate: true,
  },
  geometric: {
    centerX: 0.0345,
    centerY: -0.002,
    halfW: 0.0245,
    halfH: 0.0205,
    rim: 0.0019,
    depth: 0.0024,
    bevel: 0.0005,
    hingeY: 0.007,
    bridgeY: 0.007,
    acetate: false,
  },
};

export const TEMPLE_EAR_REST_Z = 0.104;

export function getFrameHingeSpec(id: FrameId) {
  const spec = SPECS[id];
  return {
    hingeX: spec.centerX + spec.halfW + spec.rim + (spec.acetate ? 0.0014 : 0.001),
    hingeY: spec.hingeY,
    bridgeY: spec.bridgeY,
  };
}

/** Evaluates a clean, symmetric 2D lens contour point in local eye coordinates (side: +1 right, -1 left). */
function sampleLensPoint(
  id: FrameId,
  angle: number,
  side: 1 | -1,
  spec: FrameSpec,
  expand = 0,
): THREE.Vector2 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const w = spec.halfW + expand;
  const h = spec.halfH + expand;
  // Outward factor: +1 toward outer temple, -1 toward nose bridge
  const out = c * side;

  if (id === "rectangle" || id === "square") {
    const p = id === "rectangle" ? 4.4 : 4.0;
    const r = 1 / Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
    // Slight optical cheek taper on the lower rim
    const bottomTaper = s < 0 ? 1 - 0.06 * Math.abs(s) : 1;
    const topLift = s > 0 ? 1 + 0.04 * out * s : 1;
    return new THREE.Vector2(c * r * w * bottomTaper, s * r * h * topLift);
  }
  if (id === "round" || id === "oval") {
    return new THREE.Vector2(c * w, s * h);
  }
  if (id === "cat-eye") {
    const p = 3.2;
    const r = 1 / Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
    const u = (out + 1) * 0.5;
    const wing = u * u * Math.max(0, s);
    const lowerTaper = s < 0 ? 1 - 0.14 * Math.abs(s) : 1;
    const x = c * r * w * lowerTaper + side * wing * (0.005 + expand * 0.75);
    const y = s * r * h * (s > 0 ? 0.88 + 0.32 * wing : 0.92) + wing * (0.0038 + expand * 0.5);
    return new THREE.Vector2(x, y);
  }
  if (id === "aviator") {
    // Authentic aviator teardrop: flat top brow, sweeping lower-outer drop
    const p = 2.6;
    const r = 1 / Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
    const u = (out + 1) * 0.5;
    const upperFlat = s > 0 ? 0.84 : 0.98;
    const teardrop = s < 0 ? Math.abs(s) * (0.08 + 0.2 * u * u) : 0;
    const nasalCut = s < 0 ? 1 - 0.12 * Math.abs(s) * (1 - u) * (1 - u) : 1;
    return new THREE.Vector2(c * r * w * nasalCut, s * r * h * upperFlat - teardrop * h);
  }
  if (id === "browline") {
    const p = s > 0 ? 3.8 : 2.3;
    const r = 1 / Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
    const lowerTaper = s < 0 ? 1 - 0.07 * Math.abs(s) : 1;
    return new THREE.Vector2(c * r * w * lowerTaper, s * r * h);
  }
  // Geometric octagon with soft chamfered corners
  const sides = 8;
  const sector = (Math.PI * 2) / sides;
  const offset = Math.PI / 8;
  const a = ((angle + Math.PI * 4 + offset) % sector) - offset;
  const polyR = Math.cos(offset) / Math.cos(a);
  const smoothR = 0.84 * polyR + 0.16;
  return new THREE.Vector2(c * smoothR * w, s * smoothR * h);
}

function buildContourPoints(
  id: FrameId,
  side: 1 | -1,
  spec: FrameSpec,
  expand: number,
  segments = 64,
) {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    pts.push(sampleLensPoint(id, angle, side, spec, expand));
  }
  return pts;
}

function buildRimMesh(id: FrameId, side: 1 | -1, spec: FrameSpec, material: THREE.Material) {
  const outer = buildContourPoints(id, side, spec, spec.rim);
  const inner = buildContourPoints(id, side, spec, 0);
  const shape = new THREE.Shape(outer);
  const hole = new THREE.Path(inner.reverse());
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: spec.depth,
    bevelEnabled: true,
    bevelThickness: spec.bevel,
    bevelSize: spec.bevel * 0.85,
    bevelSegments: 3,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -spec.depth / 2);
  return new THREE.Mesh(geometry, material);
}

function buildBrowbarMesh(side: 1 | -1, spec: FrameSpec, material: THREE.Material) {
  // Thick sculpted acetate upper browbar for Clubmaster / Browline
  const outerPts: THREE.Vector2[] = [];
  const innerPts: THREE.Vector2[] = [];
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = 0.06 + t * (Math.PI - 0.12);
    // Smoothly taper browbar thickness at inner/outer ends for an authentic Clubmaster silhouette.
    const taper = Math.pow(Math.sin(t * Math.PI), 0.55);
    const thickness = 0.0014 + taper * 0.0036;
    outerPts.push(sampleLensPoint("browline", angle, side, spec, thickness));
    innerPts.push(sampleLensPoint("browline", angle, side, spec, -0.0003));
  }
  const shape = new THREE.Shape([...outerPts, ...innerPts.reverse()]);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: spec.depth * 1.05,
    bevelEnabled: true,
    bevelThickness: 0.00075,
    bevelSize: 0.00065,
    bevelSegments: 3,
  });
  geometry.translate(0, 0, -spec.depth * 0.55);
  return new THREE.Mesh(geometry, material);
}

function buildLensMesh(id: FrameId, side: 1 | -1, spec: FrameSpec, material: THREE.Material) {
  const segments = 64;
  const rings = 5;
  const bulge = 0.0022;
  const contour = buildContourPoints(id, side, spec, 0.0004, segments);

  // Compute exact contour bounds so gradient tints sweep edge-to-edge on every frame shape.
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const pt of contour) {
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;
  }
  const spanX = Math.max(1e-5, maxX - minX);
  const spanY = Math.max(1e-5, maxY - minY);

  // Gently curved convex optical lens with normalized UVs so gradient tints sweep cleanly top to bottom.
  const positions: number[] = [0, 0, bulge];
  const uvs: number[] = [
    Math.min(1, Math.max(0, (0 - minX) / spanX)),
    Math.min(1, Math.max(0, (0 - minY) / spanY)),
  ];
  const indices: number[] = [];

  for (let r = 1; r <= rings; r++) {
    const t = r / rings;
    const z = (1 - t * t) * bulge;
    for (let s = 0; s < segments; s++) {
      const pt = contour[s]!;
      const x = pt.x * t;
      const y = pt.y * t;
      positions.push(x, y, z);
      uvs.push(
        Math.min(1, Math.max(0, (x - minX) / spanX)),
        Math.min(1, Math.max(0, (y - minY) / spanY)),
      );
    }
  }

  for (let s = 0; s < segments; s++) {
    const next = (s + 1) % segments;
    indices.push(0, 1 + s, 1 + next);
  }
  for (let r = 2; r <= rings; r++) {
    const prevStart = 1 + (r - 2) * segments;
    const currStart = 1 + (r - 1) * segments;
    for (let s = 0; s < segments; s++) {
      const next = (s + 1) % segments;
      indices.push(prevStart + s, currStart + s, currStart + next);
      indices.push(prevStart + s, currStart + next, prevStart + next);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = 3;
  return mesh;
}

function buildBridge(spec: FrameSpec, materials: GlassesMaterialSet) {
  const group = new THREE.Group();
  const innerEdgeX = spec.centerX - spec.halfW - spec.rim * 0.35;
  const archSpan = Math.max(0.008, innerEdgeX);

  if (spec.acetate && !spec.browline) {
    // Carved beveled acetate keyhole bridge matching the front rim depth
    const span = archSpan + 0.0022;
    const topY = spec.bridgeY + 0.0046;
    const botY = spec.bridgeY - 0.0016;
    const shape = new THREE.Shape();
    shape.moveTo(-span, topY - 0.001);
    shape.quadraticCurveTo(0, topY + 0.0015, span, topY - 0.001);
    shape.lineTo(span, botY);
    shape.quadraticCurveTo(span * 0.45, botY + 0.0022, 0, botY + 0.0034);
    shape.quadraticCurveTo(-span * 0.45, botY + 0.0022, -span, botY);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: spec.depth * 0.92,
      bevelEnabled: true,
      bevelThickness: spec.bevel * 0.85,
      bevelSize: spec.bevel * 0.7,
      bevelSegments: 3,
    });
    geom.translate(0, 0, -spec.depth * 0.42);
    group.add(new THREE.Mesh(geom, materials.primary));
  } else {
    // Arched metal nose bridge
    const bridgeMat = spec.browline ? materials.metal : materials.primary;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-(archSpan + 0.0018), spec.bridgeY - 0.0015, 0.0004),
      new THREE.Vector3(-archSpan * 0.4, spec.bridgeY + 0.0024, 0.0016),
      new THREE.Vector3(0, spec.bridgeY + 0.0032, 0.002),
      new THREE.Vector3(archSpan * 0.4, spec.bridgeY + 0.0024, 0.0016),
      new THREE.Vector3(archSpan + 0.0018, spec.bridgeY - 0.0015, 0.0004),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.00135, 10, false), bridgeMat));
  }

  if (spec.doubleBridge) {
    // Classic Aviator top brow bar welded cleanly into both upper-inner rims
    const topSpan = spec.centerX - spec.halfW * 0.45;
    const topY = spec.centerY + spec.halfH * 0.78;
    const barCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-topSpan, topY - 0.0006, 0.0001),
      new THREE.Vector3(0, topY + 0.0012, 0.0014),
      new THREE.Vector3(topSpan, topY - 0.0006, 0.0001),
    ]);
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(barCurve, 18, 0.0012, 10, false), materials.primary),
    );
  }
  return group;
}

function buildNosePads(spec: FrameSpec, materials: GlassesMaterialSet) {
  const group = new THREE.Group();
  const rimInnerX = spec.centerX - spec.halfW;
  for (const side of [-1, 1] as const) {
    // Delicate gooseneck metal pad arm
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * (rimInnerX + 0.0008), spec.bridgeY - 0.002, -0.001),
      new THREE.Vector3(side * (rimInnerX - 0.0015), spec.bridgeY - 0.0045, -0.0055),
      new THREE.Vector3(side * 0.0078, spec.bridgeY - 0.0055, -0.0085),
    ]);
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(armCurve, 10, 0.00045, 6, false), materials.metal),
    );

    // Translucent silicone teardrop nose pad resting softly against the nose
    const padGeom = new THREE.SphereGeometry(0.0036, 12, 10);
    padGeom.scale(0.45, 1.35, 0.72);
    const pad = new THREE.Mesh(padGeom, materials.nosePad);
    pad.position.set(side * 0.0076, spec.bridgeY - 0.006, -0.009);
    pad.rotation.set(0.18, side * -0.45, side * 0.22);
    pad.renderOrder = 2;
    group.add(pad);
  }
  return group;
}

function buildTemple(side: 1 | -1, spec: FrameSpec, materials: GlassesMaterialSet) {
  const group = new THREE.Group();
  group.name = side === -1 ? "temple_l" : "temple_r";
  const hingeX = side * (spec.centerX + spec.halfW + spec.rim + (spec.acetate ? 0.0014 : 0.001));
  const hingeY = spec.hingeY;
  group.position.set(hingeX, hingeY, -0.0012);

  // Metallic 5-barrel hinge block
  const hingeGeom = new THREE.BoxGeometry(0.0024, 0.003, 0.0046);
  const hinge = new THREE.Mesh(hingeGeom, materials.metal);
  hinge.position.set(-side * 0.0008, 0, -0.0012);
  group.add(hinge);

  // Main temple shaft starts cleanly inside the hinge barrel and extends straight back to the ear top.
  const shaftRadius = spec.acetate ? 0.0021 : 0.0011;
  const shaftCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(side * 0.0004, 0.0003, -0.036),
    new THREE.Vector3(side * 0.0002, 0.0002, -0.072),
    new THREE.Vector3(0, -0.0004, -TEMPLE_EAR_REST_Z),
  ]);
  const shaftGeom = new THREE.TubeGeometry(shaftCurve, 20, shaftRadius, 8, false);
  shaftGeom.scale(0.68, 1.45, 1);
  group.add(new THREE.Mesh(shaftGeom, materials.primary));

  // Ergonomic curved temple tip tucks softly inward behind the ear without peeking under the rim.
  const tipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.0004, -(TEMPLE_EAR_REST_Z - 0.001)),
    new THREE.Vector3(-side * 0.0016, -0.0045, -0.114),
    new THREE.Vector3(-side * 0.0034, -0.0115, -0.122),
    new THREE.Vector3(-side * 0.0045, -0.016, -0.125),
  ]);
  const tipGeom = new THREE.TubeGeometry(tipCurve, 14, spec.acetate ? 0.002 : 0.0018, 8, false);
  tipGeom.scale(0.65, 1.25, 1);
  group.add(new THREE.Mesh(tipGeom, materials.templeTip));

  return group;
}

export function buildGlassesFrame(id: FrameId, materials: GlassesMaterialSet) {
  const spec = SPECS[id];
  const root = new THREE.Group();
  // Subtle natural pantoscopic tilt (~4°)
  root.rotation.x = 0.07;

  for (const side of [-1, 1] as const) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * spec.centerX, spec.centerY, 0);
    // Subtle face-wrap curvature (~4°)
    eyeGroup.rotation.y = -side * 0.07;

    const rimMaterial = spec.browline ? materials.metal : materials.primary;
    eyeGroup.add(buildRimMesh(id, side, spec, rimMaterial));
    if (spec.browline) eyeGroup.add(buildBrowbarMesh(side, spec, materials.primary));
    eyeGroup.add(buildLensMesh(id, side, spec, materials.lens));

    // Endpiece lug + subtle metallic corner rivet
    const endWidth = spec.acetate ? 0.0032 : 0.0024;
    const endX = side * (spec.halfW + spec.rim + endWidth * 0.35);
    const endY = spec.hingeY - spec.centerY;
    const endGeom = new THREE.BoxGeometry(
      endWidth,
      spec.acetate ? 0.0044 : 0.0024,
      spec.depth * 0.92,
    );
    const endMesh = new THREE.Mesh(endGeom, materials.primary);
    endMesh.position.set(endX, endY, -0.0005);
    eyeGroup.add(endMesh);

    if (spec.acetate) {
      const rivet = new THREE.Mesh(new THREE.BoxGeometry(0.0024, 0.0008, 0.0008), materials.metal);
      rivet.position.set(endX - side * 0.0012, endY, spec.depth * 0.55);
      eyeGroup.add(rivet);
    }
    root.add(eyeGroup);
    root.add(buildTemple(side, spec, materials));
  }

  root.add(buildBridge(spec, materials));
  root.add(buildNosePads(spec, materials));
  return root;
}
