import * as THREE from 'three';

export const HALF = 20; // arena is 40 x 40 units
const WALL_H = 6;

// Solid blocks: [centerX, centerZ, width, depth, height]
const BLOCKS = [
  [-10, -6, 5, 5, 1.6],     // low block
  [-13.5, -12.5, 4, 4, 3.0], // step
  [-2, -17, 16, 6, 4.4],     // back balcony
  [11, -9.6, 2.4, 2.4, 7],   // twin pillars (wall-jump between them)
  [11, -4.4, 2.4, 2.4, 7],
  [9, 10, 8, 5, 1.4],        // wide low stage
  [10.5, 11, 3, 2.5, 2.8],   // step on top of it
  [-6, 9, 2, 2, 1.2],        // crate
];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export class World {
  constructor() {
    this.half = HALF;
    this.boxes = BLOCKS.map(([cx, cz, w, d, h]) => ({
      minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: 0, maxY: h,
    }));
  }

  // Highest surface under a circle at (x,z) that is at or below height y.
  groundAt(x, z, r, y) {
    let g = 0;
    for (const b of this.boxes) {
      if (b.maxY <= y + 0.06 && b.maxY > g && circleRect(x, z, r, b)) g = b.maxY;
    }
    return g;
  }

  // Push a standing cylinder out of blocks and arena walls. Returns wall normal [nx,nz] or null.
  resolveXZ(p, r, h) {
    let n = null;
    this.hitBox = null; // the block we were pushed out of (null for arena walls)
    for (const b of this.boxes) {
      if (p.y >= b.maxY - 0.05 || p.y + h <= b.minY) continue;
      const cx = clamp(p.x, b.minX, b.maxX), cz = clamp(p.z, b.minZ, b.maxZ);
      let dx = p.x - cx, dz = p.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        dx /= d; dz /= d;
        p.x = cx + dx * r; p.z = cz + dz * r;
        n = [dx, dz];
      } else {
        const l = p.x - b.minX, rr = b.maxX - p.x, nn = p.z - b.minZ, f = b.maxZ - p.z;
        const m = Math.min(l, rr, nn, f);
        if (m === l) { p.x = b.minX - r; n = [-1, 0]; }
        else if (m === rr) { p.x = b.maxX + r; n = [1, 0]; }
        else if (m === nn) { p.z = b.minZ - r; n = [0, -1]; }
        else { p.z = b.maxZ + r; n = [0, 1]; }
      }
      this.hitBox = b;
    }
    const H = this.half - r;
    const was = n;
    if (p.x < -H) { p.x = -H; n = [1, 0]; }
    if (p.x > H) { p.x = H; n = [-1, 0]; }
    if (p.z < -H) { p.z = -H; n = [0, 1]; }
    if (p.z > H) { p.z = H; n = [0, -1]; }
    if (n !== was) this.hitBox = null;
    return n;
  }

  // Is there solid floor (a block top or the ground) under a point at height y?
  supportAt(x, z, y) {
    if (y <= 0.01) return true;
    for (const b of this.boxes) if (Math.abs(b.maxY - y) < 0.02 && circleRect(x, z, 0.05, b)) return true;
    return false;
  }

  // Landing: highest block top crossed between prevY and y.
  landing(x, z, r, prevY, y) {
    let top = y <= 0 ? 0 : -1;
    for (const b of this.boxes) {
      if (prevY >= b.maxY - 0.001 && y < b.maxY && circleRect(x, z, r, b) && b.maxY > top) top = b.maxY;
    }
    return top;
  }

  // Distance along a ray to the first block, wall, floor or ceiling (for the camera).
  raycast(o, d, maxT) {
    let t = maxT;
    for (const b of this.boxes) {
      const hit = rayBox(o, d, b);
      if (hit >= 0 && hit < t) t = hit;
    }
    const lim = this.half - 0.3;
    if (d.x > 1e-6) t = Math.min(t, (lim - o.x) / d.x);
    if (d.x < -1e-6) t = Math.min(t, (-lim - o.x) / d.x);
    if (d.z > 1e-6) t = Math.min(t, (lim - o.z) / d.z);
    if (d.z < -1e-6) t = Math.min(t, (-lim - o.z) / d.z);
    if (d.y < -1e-6) t = Math.min(t, (0.35 - o.y) / d.y);
    return Math.max(0, t);
  }
}

function circleRect(x, z, r, b) {
  const cx = clamp(x, b.minX, b.maxX), cz = clamp(z, b.minZ, b.maxZ);
  const dx = x - cx, dz = z - cz;
  return dx * dx + dz * dz < r * r;
}

function rayBox(o, d, b) {
  let t0 = -Infinity, t1 = Infinity;
  for (const [oa, da, mn, mx] of [[o.x, d.x, b.minX, b.maxX], [o.y, d.y, b.minY, b.maxY], [o.z, d.z, b.minZ, b.maxZ]]) {
    if (Math.abs(da) < 1e-8) { if (oa < mn || oa > mx) return -1; continue; }
    let a = (mn - oa) / da, c = (mx - oa) / da;
    if (a > c) [a, c] = [c, a];
    t0 = Math.max(t0, a); t1 = Math.min(t1, c);
    if (t0 > t1) return -1;
  }
  return t0 >= 0 ? t0 : -1;
}

// ---------- visuals ----------

function paperTexture(size, cells, base, minor, major) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, size, size);
  const step = size / cells;
  for (let i = 0; i <= cells; i++) {
    const strong = i % 5 === 0;
    g.strokeStyle = strong ? major : minor;
    g.lineWidth = strong ? 2.2 : 1;
    const p = Math.round(i * step) + 0.5;
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, size); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(size, p); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function buildArena(scene, world) {
  const INK = 0x1b1d24;
  const group = new THREE.Group();

  // Floor: graph paper, one cell per unit (helps judge distance in 3D).
  const floorTex = paperTexture(2048, 40, '#f6f2e8', 'rgba(70,110,170,0.22)', 'rgba(70,110,170,0.5)');
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(HALF * 2, HALF * 2),
    new THREE.MeshLambertMaterial({ map: floorTex })
  );
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  // Walls
  const wallMat = new THREE.MeshLambertMaterial({ color: 0xe6dfd0 });
  const edgeMat = new THREE.LineBasicMaterial({ color: INK });
  for (let i = 0; i < 4; i++) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, WALL_H), wallMat);
    const a = (i * Math.PI) / 2;
    w.position.set(Math.sin(a) * -HALF, WALL_H / 2, Math.cos(a) * -HALF);
    w.rotation.y = a;
    group.add(w);
    // ink lines along the base and top of each wall
    for (const y of [0.02, WALL_H]) {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-HALF, y, 0), new THREE.Vector3(HALF, y, 0),
      ]);
      const l = new THREE.Line(g, edgeMat);
      l.position.copy(w.position).setY(0);
      l.rotation.y = a;
      l.translateZ(0.01);
      group.add(l);
    }
  }
  // corner lines
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x * HALF, 0, z * HALF), new THREE.Vector3(x * HALF, WALL_H, z * HALF),
    ]);
    group.add(new THREE.Line(g, edgeMat));
  }

  // Blocks: white paper boxes with ink edges and a light hatch on top.
  const blockMat = new THREE.MeshToonMaterial({ color: 0xfbf8f0 });
  const topTex = paperTexture(256, 4, '#fbf8f0', 'rgba(27,29,36,0.10)', 'rgba(27,29,36,0.10)');
  topTex.wrapS = topTex.wrapT = THREE.RepeatWrapping;
  const topMat = new THREE.MeshToonMaterial({ color: 0xffffff, map: topTex });
  for (const b of world.boxes) {
    const w = b.maxX - b.minX, h = b.maxY - b.minY, d = b.maxZ - b.minZ;
    const geo = new THREE.BoxGeometry(w, h, d);
    const t = topMat.clone();
    t.map = topTex.clone();
    t.map.repeat.set(w / 2, d / 2);
    t.map.needsUpdate = true;
    // materials order: +x, -x, +y, -y, +z, -z
    const m = new THREE.Mesh(geo, [blockMat, blockMat, t, blockMat, blockMat, blockMat]);
    m.position.set((b.minX + b.maxX) / 2, h / 2, (b.minZ + b.maxZ) / 2);
    group.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
    e.position.copy(m.position);
    e.scale.setScalar(1.002);
    group.add(e);
  }

  scene.add(group);
  return group;
}
