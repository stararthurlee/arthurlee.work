import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { motion, useMotionValue, MotionValue, animate } from "framer-motion";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    setIsMobile(mq.matches);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

const BASE = import.meta.env.BASE_URL;

// ── Categories & colors ───────────────────────────────────────────────
// Colors are lighter so multiply-blend intersections produce readable hues,
// not just near-black. Each pair of crossing lines creates a visible mixed tone.
const CATS = {
  architecture: { color: "#adc9be", label: "Architecture" },
  education:    { color: "#e9b4ae", label: "Education"    },
  exhibition:   { color: "#e8d96e", label: "Exhibition"   },
} as const;
type Cat = keyof typeof CATS;

interface NodeDef {
  id: string; src: string;
  w: number; h: number;
  ix: number; iy: number;
  rot: number; cat: Cat;
  title: string; year: string;
  projectId: number;
}

const NODES: NodeDef[] = [
  { id: "a1", src: `${BASE}images/projects/loisaida/1.jpg`,                                                    w: 360, h: 270, ix: 1212, iy: 39,  rot: -1.2, cat: "exhibition",   title: "Archive for Loisaida",                          year: "2024–2025", projectId: 1 },
  { id: "a2", src: `${BASE}images/projects/potentials/371.jpg`,                                               w: 310, h: 310, ix: 1219, iy: 1012, rot:  1.5, cat: "architecture", title: "Potentials: Loisaida as Virtual Power Plant",    year: "2025",      projectId: 2 },
  { id: "a3b", src: `${BASE}images/projects/monsters/plan-oblique.jpg`, w: 285, h: 444, ix: 44,   iy: 82, rot: -0.5, cat: "architecture", title: "Field of Monsters: The Gutterpillar", year: "2024", projectId: 3 },
  { id: "a3c", src: `${BASE}images/projects/monsters/funny-drawing.jpg`, w: 275, h: 237, ix: 52,   iy: 588, rot: -1.8, cat: "architecture", title: "Field of Monsters: The Gutterpillar", year: "2024", projectId: 3 },
  { id: "e1", src: `${BASE}images/projects/walking-and-mapping/1.jpg`,                                       w: 296, h: 370, ix: 1749, iy: 990, rot:  1.0, cat: "education",    title: "Collective Walking and Mapping",                 year: "2024",      projectId: 9 },
  { id: "e2", src: `${BASE}images/projects/planetary-gardens/design-model.jpg`,                              w: 316, h: 238, ix: 217,  iy: 1410, rot: -1.5, cat: "architecture", title: "Planetary Gardens: Remediating Downsview",       year: "2023",      projectId: 6 },
  { id: "x1", src: `${BASE}images/projects/plant-doctor/250213%20Menschel%20A%204.jpg`,                      w: 290, h: 218, ix: 400,  iy: 91, rot:  2.0, cat: "exhibition",   title: "Plant Doctor 植物 師",                           year: "2025",      projectId: 8 },
  { id: "r1", src: `${BASE}images/projects/full-scale/img7.jpg`,                                              w: 220, h: 108, ix: 89,   iy: 976,  rot: -0.3, cat: "architecture", title: "Full-Scale Architectural Detail",                year: "2022",      projectId: 7 },
  { id: "v1", src: `${BASE}images/projects/vigo/exploded-axon.jpg`,                                           w: 252, h: 189, ix: 391,  iy: 660, rot:  2.2, cat: "architecture", title: "Translating Vigo University",                    year: "2023",      projectId: 4 },
  { id: "h5", src: `${BASE}images/projects/housing-analysis/housing4-left.jpg`,                              w: 150, h: 200, ix: 401,  iy: 1116, rot: -1.0, cat: "architecture", title: "Housing Analysis",                               year: "2024",      projectId: 5 },
  { id: "l1", src: `${BASE}images/projects/loisaida/thesis-diagram.jpg`,                                    w: 224, h: 160, ix: 1335, iy: 844, rot:  0.8, cat: "exhibition",   title: "Archive for Loisaida",                           year: "2024–2025", projectId: 1 },
  { id: "l2", src: `${BASE}images/projects/loisaida/4.jpg`,                                                 w: 420, h: 315, ix: 728,  iy: 69,  rot:  1.3, cat: "exhibition",   title: "Archive for Loisaida",                           year: "2024–2025", projectId: 1 },
  { id: "l3", src: `${BASE}images/projects/loisaida/5.jpg`,                                                 w: 375, h: 375, ix: 1212, iy: 306, rot: -0.9, cat: "exhibition",   title: "Archive for Loisaida",                           year: "2024–2025", projectId: 1 },
  { id: "l4", src: `${BASE}images/projects/loisaida/7.jpg`,                                                 w: 325, h: 244, ix: 1168, iy: 579, rot:  1.6, cat: "exhibition",   title: "Archive for Loisaida",                           year: "2024–2025", projectId: 1 },
  { id: "sp1", src: `${BASE}images/projects/teaching-saturday-program/satpro_drawing_1774104740671.jpg`,   w: 220, h: 275, ix: 895, iy: 881, rot: -1.5, cat: "education",    title: "Teaching at the Saturday Program",                year: "2022–2025", projectId: 10 },
  { id: "sp2", src: `${BASE}images/projects/teaching-saturday-program/DSC03802_Edit_-_Copy_1774104770115.jpg`, w: 250, h: 250, ix: 733, iy: 674, rot:  1.0, cat: "education",    title: "Teaching at the Saturday Program",                year: "2022–2025", projectId: 10 },
  { id: "ec1", src: `${BASE}images/projects/exquisite-corpse/1.jpg`,                                          w: 240, h: 240, ix: 405, iy: 378, rot:  0.5, cat: "architecture", title: "Exquisite Corpse",                                 year: "2021",      projectId: 11 },
  { id: "sgc1", src: `${BASE}images/projects/sky-ground-corner/2.jpg`,                                         w: 224, h: 168, ix: 588, iy: 1407, rot: -1.2, cat: "architecture", title: "Sky, Ground, Corner",                           year: "2022",      projectId: 12 },
  { id: "sgc2", src: `${BASE}images/projects/sky-ground-corner/4.jpg`,                                         w: 200, h: 200, ix: 741, iy: 1280, rot:  1.3, cat: "architecture", title: "Sky, Ground, Corner",                           year: "2022",      projectId: 12 },
];

const EDGES: Array<{ a: string; b: string; cat: Cat; seed: number }> = [
  { a: "a1", b: "a2", cat: "architecture", seed: 11 },
  { a: "a2", b: "a3b", cat: "architecture", seed: 12 },
  { a: "a3c", b: "a3b", cat: "architecture", seed: 14 },
  { a: "e1", b: "e2", cat: "education",    seed: 21 },
  { a: "x1", b: "a3b", cat: "exhibition",   seed: 31 },
  { a: "r1", b: "e2", cat: "architecture", seed: 41 },
  { a: "r1", b: "a2", cat: "architecture", seed: 42 },
  { a: "v1", b: "r1", cat: "architecture", seed: 43 },
  { a: "h5", b: "r1", cat: "architecture", seed: 44 },
  { a: "l1", b: "a1", cat: "exhibition",   seed: 45 },
  { a: "l2", b: "a1", cat: "exhibition",   seed: 46 },
  { a: "l3", b: "l2", cat: "exhibition",   seed: 47 },
  { a: "l4", b: "e2", cat: "exhibition",   seed: 48 },
  { a: "sp1", b: "e1", cat: "education",   seed: 61 },
  { a: "sp2", b: "sp1", cat: "education",  seed: 62 },
  { a: "ec1", b: "a3b", cat: "architecture", seed: 71 },
  { a: "sgc1", b: "sgc2", cat: "architecture", seed: 81 },
  { a: "sgc2", b: "a3b", cat: "architecture", seed: 82 },
];

function rnd(s: number) {
  return ((Math.sin(s * 127.1 + 311.7) * 43758.5453) % 1 + 1) / 2;
}

// Catmull-Rom spline through a list of points → SVG cubic bezier string
function catmullRomPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const α = 1 / 6;
    const cp1x = p1.x + (p2.x - p0.x) * α;
    const cp1y = p1.y + (p2.y - p0.y) * α;
    const cp2x = p2.x - (p3.x - p1.x) * α;
    const cp2y = p2.y - (p3.y - p1.y) * α;
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)},${cp2x.toFixed(1)},${cp2y.toFixed(1)},${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

// Wandering, indirect path — gentle organic curves between nodes
function wanderingPath(x1: number, y1: number, x2: number, y2: number, seed: number): string {
  const dx  = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx  = -dy / len, ny = dx / len; // perpendicular unit vector

  const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];

  // 3–4 waypoints with modest drift
  const nWP = 3 + Math.floor(rnd(seed * 13.7) * 2);
  for (let i = 1; i <= nWP; i++) {
    const t    = i / (nWP + 1);
    const jit  = (rnd(seed * (i * 3.1 + 0.7)) - 0.5) * 0.18;
    const bx   = x1 + dx * (t + jit);
    const by   = y1 + dy * (t + jit);
    // Gentle perpendicular drift — up to ±35% of line length
    const perp = (rnd(seed * (i * 2.3 + 1.1)) - 0.5) * len * 0.38;
    pts.push({ x: bx + nx * perp, y: by + ny * perp });
  }

  pts.push({ x: x2, y: y2 });
  return catmullRomPath(pts);
}

// ── Live line — subscribes to motion values, updates without re-renders
function TetheredLine({
  xA, yA, wA, hA,
  xB, yB, wB, hB,
  color, seed,
}: {
  xA: MotionValue<number>; yA: MotionValue<number>; wA: number; hA: number;
  xB: MotionValue<number>; yB: MotionValue<number>; wB: number; hB: number;
  color: string; seed: number;
}) {
  const [d, setD] = useState("");

  useEffect(() => {
    const update = () => {
      const ax = xA.get() + wA / 2, ay = yA.get() + hA / 2;
      const bx = xB.get() + wB / 2, by = yB.get() + hB / 2;
      setD(wanderingPath(ax, ay, bx, by, seed));
    };
    update();
    const unsubs = [xA, yA, xB, yB].map(mv => mv.on("change", update));
    return () => unsubs.forEach(f => f());
  }, [xA, yA, xB, yB, wA, hA, wB, hB, seed]);

  return (
    <path
      d={d}
      stroke={color}
      strokeWidth={1.3}
      strokeDasharray="2 4"
      strokeLinecap="round"
      fill="none"
      opacity={0.9}
      style={{ mixBlendMode: "multiply" }}
    />
  );
}

// ── Snap a value to the nearest graph-paper grid unit ────────────────
function snapToGrid(val: number, unit: number) {
  return Math.round(val / unit) * unit;
}

// ── Compute evenly-spread grid target positions, snapped to paper grid ─
// SVG grid: 18px minor squares, 90px major squares
const MINOR_GRID = 18;
const MAJOR_GRID = 90;

function computeGridPositions(canvasW: number, canvasH: number) {
  const gap = MINOR_GRID; // one green grid square = 18px
  const numCols = 4;
  const numRows = Math.ceil(NODES.length / numCols);

  // Group nodes into rows
  const rows: NodeDef[][] = Array.from({ length: numRows }, (_, r) =>
    NODES.slice(r * numCols, (r + 1) * numCols)
  );

  // Height of each row = tallest image in that row
  const rowHeights = rows.map(row => Math.max(...row.map(n => n.h)));
  // Width of each row = sum of image widths + gaps between them
  const rowWidths  = rows.map(row =>
    row.reduce((s, n) => s + n.w, 0) + (row.length - 1) * gap
  );

  const startY = 2 * MINOR_GRID; // 2 green tiles from the top

  const positions: Record<string, { x: number; y: number }> = {};

  let rowY = startY;
  rows.forEach((row, r) => {
    // Center each row horizontally
    const startX = Math.max(gap, (canvasW - rowWidths[r]) / 2);
    let x = startX;
    row.forEach(node => {
      // Center image vertically within its row
      const y = rowY + (rowHeights[r] - node.h) / 2;
      positions[node.id] = {
        x: snapToGrid(x, MINOR_GRID),
        y: snapToGrid(y, MINOR_GRID),
      };
      x += node.w + gap;
    });
    rowY += rowHeights[r] + gap;
  });

  return positions;
}

// ── Draggable image with hover label ─────────────────────────────────
function ImageNode({
  node, xMv, yMv, gridMode, index,
}: {
  node: NodeDef;
  xMv: MotionValue<number>;
  yMv: MotionValue<number>;
  gridMode: boolean;
  index: number;
}) {
  const [, navigate] = useLocation();
  const dragging = useRef(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      drag={!gridMode}
      dragMomentum={false}
      style={{
        x: xMv, y: yMv,
        position: "absolute", left: 0, top: 0,
        width: node.w,
        rotate: gridMode ? 0 : node.rot,
        cursor: gridMode ? "pointer" : "grab",
        touchAction: "none",
        zIndex: 10,
      }}
      whileDrag={{ cursor: "grabbing", zIndex: 20 }}
      onDragStart={() => { dragging.current = true; setHovered(false); }}
      onDragEnd={() => { setTimeout(() => { dragging.current = false; }, 60); }}
      onClick={() => { if (!dragging.current) navigate(`/projects/${node.projectId}`); }}
      onHoverStart={() => { if (!dragging.current) setHovered(true); }}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="relative overflow-hidden shadow-sm">
        <img
          src={node.src} draggable={false} alt=""
          className="w-full block"
          style={{ pointerEvents: "none", userSelect: "none" }}
        />

        {/* Hover overlay — white fog with title + year */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          style={{
            position: "absolute", inset: 0,
            background: CATS[node.cat].color + "d8",
            backdropFilter: "blur(1px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "8px 9px",
            pointerEvents: "none",
          }}
        >
          {/* Title — top edge */}
          <p style={{
            fontFamily: "inherit",
            fontSize: 10,
            lineHeight: 1.3,
            letterSpacing: "0.03em",
            color: "#1c1c1c",
            margin: 0,
            fontWeight: 400,
            fontStyle: "italic",
          }}>
            {node.title}
          </p>
          {/* Year — bottom edge */}
          <p style={{
            fontFamily: "inherit",
            fontSize: 9,
            letterSpacing: "0.1em",
            color: "#6a6a6a",
            margin: 0,
            textTransform: "uppercase",
          }}>
            {node.year}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ── All nodes for mobile grid (all 19, mirroring the desktop constellation) ──
const MOBILE_PROJECTS = NODES;

// ── Mobile grid view ──────────────────────────────────────────────────
function MobileGrid() {
  const [, navigate] = useLocation();
  return (
    <div
      className="w-full"
      style={{ backgroundColor: "#f5f2e8", paddingBottom: 64 }}
    >
      <div className="columns-2 gap-3 px-4 pt-4">
        {MOBILE_PROJECTS.map(node => (
          <div
            key={node.id}
            className="break-inside-avoid mb-3 cursor-pointer group relative overflow-hidden"
            onClick={() => navigate(`/projects/${node.projectId}`)}
          >
            <img
              src={node.src}
              alt=""
              draggable={false}
              className="w-full block"
              style={{ pointerEvents: "none", userSelect: "none" }}
            />
            <div
              className="absolute inset-0 flex flex-col justify-between p-2 opacity-0 group-active:opacity-100 transition-opacity"
              style={{ background: CATS[node.cat].color + "d0" }}
            >
              <p style={{
                fontFamily: "inherit", fontSize: 9, lineHeight: 1.3,
                letterSpacing: "0.03em", color: "#1c1c1c", fontStyle: "italic",
              }}>
                {node.title}
              </p>
              <p style={{
                fontFamily: "inherit", fontSize: 8, letterSpacing: "0.1em",
                color: "#555", textTransform: "uppercase",
              }}>
                {node.year}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 px-4 pt-4">
        {(Object.entries(CATS) as [Cat, typeof CATS[Cat]][]).map(([, { color, label }]) => (
          <div key={label} className="flex items-center gap-2">
            <svg width={24} height={8}><line x1={0} y1={4} x2={24} y2={4}
              stroke={color} strokeWidth={1.1} strokeDasharray="2.5 5" strokeLinecap="round" /></svg>
            <span style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color, fontFamily: "inherit" }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────
export function TetheredCanvas() {
  const isMobile = useIsMobile();
  const [gridMode, setGridMode] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  // One motion-value pair per node — hooks must be unconditional
  const x0 = useMotionValue(NODES[0].ix); const y0 = useMotionValue(NODES[0].iy);
  const x1 = useMotionValue(NODES[1].ix); const y1 = useMotionValue(NODES[1].iy);
  const x2 = useMotionValue(NODES[2].ix); const y2 = useMotionValue(NODES[2].iy);
  const x3 = useMotionValue(NODES[3].ix); const y3 = useMotionValue(NODES[3].iy);
  const x4 = useMotionValue(NODES[4].ix); const y4 = useMotionValue(NODES[4].iy);
  const x5 = useMotionValue(NODES[5].ix); const y5 = useMotionValue(NODES[5].iy);
  const x6 = useMotionValue(NODES[6].ix); const y6 = useMotionValue(NODES[6].iy);
  const x7 = useMotionValue(NODES[7].ix); const y7 = useMotionValue(NODES[7].iy);
  const x8 = useMotionValue(NODES[8].ix); const y8 = useMotionValue(NODES[8].iy);
  const x9 = useMotionValue(NODES[9].ix); const y9 = useMotionValue(NODES[9].iy);
  const x10 = useMotionValue(NODES[10].ix); const y10 = useMotionValue(NODES[10].iy);
  const x11 = useMotionValue(NODES[11].ix); const y11 = useMotionValue(NODES[11].iy);
  const x12 = useMotionValue(NODES[12].ix); const y12 = useMotionValue(NODES[12].iy);
  const x13 = useMotionValue(NODES[13].ix); const y13 = useMotionValue(NODES[13].iy);
  const x14 = useMotionValue(NODES[14].ix); const y14 = useMotionValue(NODES[14].iy);
  const x15 = useMotionValue(NODES[15].ix); const y15 = useMotionValue(NODES[15].iy);
  const x16 = useMotionValue(NODES[16].ix); const y16 = useMotionValue(NODES[16].iy);
  const x17 = useMotionValue(NODES[17].ix); const y17 = useMotionValue(NODES[17].iy);
  const x18 = useMotionValue(NODES[18].ix); const y18 = useMotionValue(NODES[18].iy);

  const xMvs = [x0, x1, x2, x3, x4, x5, x6, x7, x8, x9, x10, x11, x12, x13, x14, x15, x16, x17, x18];
  const yMvs = [y0, y1, y2, y3, y4, y5, y6, y7, y8, y9, y10, y11, y12, y13, y14, y15, y16, y17, y18];
  const idxOf = Object.fromEntries(NODES.map((n, i) => [n.id, i]));
  const nodeOf = Object.fromEntries(NODES.map(n => [n.id, n]));

  if (isMobile) return <MobileGrid />;

  function toggleGrid() {
    if (!canvasRef.current) return;
    const w = canvasRef.current.offsetWidth;
    const h = canvasRef.current.offsetHeight;

    if (!gridMode) {
      const positions = computeGridPositions(w, h);
      NODES.forEach((node, i) => {
        const t = positions[node.id];
        animate(xMvs[i], t.x, { type: "spring", stiffness: 90, damping: 20, delay: i * 0.05 });
        animate(yMvs[i], t.y, { type: "spring", stiffness: 90, damping: 20, delay: i * 0.05 });
      });
    } else {
      NODES.forEach((node, i) => {
        animate(xMvs[i], node.ix, { type: "spring", stiffness: 80, damping: 18, delay: i * 0.04 });
        animate(yMvs[i], node.iy, { type: "spring", stiffness: 80, damping: 18, delay: i * 0.04 });
      });
    }
    setGridMode(g => !g);
  }

  return (
    <>
      <div
        ref={canvasRef}
        className="relative w-full border-b border-border/30 select-none"
        style={{ height: "1625px", minHeight: 700, overflow: "hidden", backgroundColor: "#f5f2e8" }}
      >

        {/* ── Graph paper grid lines — visible in grid mode only ── */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: gridMode ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cpath d='M18 0v90M36 0v90M54 0v90M72 0v90M0 18h90M0 36h90M0 54h90M0 72h90' stroke='%234a8840' stroke-width='0.3' opacity='0.5'/%3E%3Cpath d='M0 0v90M0 0h90' stroke='%234a8840' stroke-width='0.65' opacity='0.6'/%3E%3C/svg%3E")`,
            backgroundSize: "90px 90px",
            backgroundPosition: "top left",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        {/* ── SVG line layer — always underneath (rendered first in DOM) */}
        <motion.svg
          className="absolute inset-0"
          width="100%" height="100%"
          animate={{ opacity: gridMode ? 0 : 1 }}
          transition={{ duration: 0.4 }}
          style={{ zIndex: 0, pointerEvents: "none" }}
        >
          {EDGES.map(edge => {
            const iA = idxOf[edge.a], iB = idxOf[edge.b];
            const nA = nodeOf[edge.a], nB = nodeOf[edge.b];
            return (
              <TetheredLine
                key={`${edge.a}-${edge.b}`}
                xA={xMvs[iA]} yA={yMvs[iA]} wA={nA.w} hA={nA.h}
                xB={xMvs[iB]} yB={yMvs[iB]} wB={nB.w} hB={nB.h}
                color={CATS[edge.cat].color}
                seed={edge.seed}
              />
            );
          })}
        </motion.svg>

        {/* ── Image nodes — always on top (rendered after SVG in DOM, z-index 10) */}
        {NODES.map((node, i) => (
          <ImageNode
            key={node.id}
            node={node}
            xMv={xMvs[i]}
            yMv={yMvs[i]}
            gridMode={gridMode}
            index={i}
          />
        ))}

        {/* ── Category legend ──────────────────────────────── */}
        <div
          className="absolute bottom-5 right-6 flex flex-col gap-1.5"
          style={{ zIndex: 5, pointerEvents: "none" }}
        >
          {(Object.entries(CATS) as [Cat, typeof CATS[Cat]][]).map(([, { color, label }]) => (
            <div key={label} className="flex items-center gap-2">
              <svg width={28} height={8} style={{ display: "block" }}>
                <line x1={0} y1={4} x2={28} y2={4}
                  stroke={color} strokeWidth={1.1}
                  strokeDasharray="2.5 5" strokeLinecap="round" />
              </svg>
              <span className="text-[10px] tracking-widest uppercase"
                style={{ color, opacity: 0.85, fontFamily: "inherit" }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Grid toggle + save layout ────────────────────── */}
        <div className="absolute bottom-5 left-6 flex items-center gap-6" style={{ zIndex: 20 }}>
          <button
            onClick={toggleGrid}
            className="text-[10px] tracking-widest uppercase transition-colors"
            style={{ color: gridMode ? "#1c1c1c" : undefined }}
          >
            {gridMode ? "Scatter" : "Gridify"}
          </button>
          <button
            onClick={async () => {
              const positions = NODES.map((n, i) => ({
                id: n.id,
                ix: Math.round(xMvs[i].get()),
                iy: Math.round(yMvs[i].get()),
              }));
              try {
                const res = await fetch("/api/layout", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(positions),
                });
                const data = await res.json();
                if (data.ok) {
                  alert(`Saved ${data.count} positions. Tell me to bake them and I'll lock them in.`);
                } else {
                  alert("Save failed — check the console.");
                }
              } catch (e) {
                alert("Could not reach the server. Is the API running?");
              }
            }}
            className="text-[10px] tracking-widest uppercase transition-colors opacity-50 hover:opacity-100"
          >
            Keep Placement
          </button>
        </div>
      </div>
    </>
  );
}
