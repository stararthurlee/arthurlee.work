import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

const BASE = import.meta.env.BASE_URL;

const CATS = {
  architecture: { color: "#adc9be", label: "Architecture" },
  education:    { color: "#e9b4ae", label: "Education"    },
  exhibition:   { color: "#e8d96e", label: "Exhibition"   },
} as const;
type Cat = keyof typeof CATS;

interface ColNode {
  id: string; src: string; rot: number; cat: Cat;
  title: string; year: string; projectId: number;
}

const COL_NODES: Record<Cat, ColNode[]> = {
  architecture: [
    { id: "a2",   src: `${BASE}images/projects/potentials/371.jpg`,                                                          rot:  1.5, cat: "architecture", title: "Potentials: Loisaida as Virtual Power Plant",   year: "2025",      projectId: 2  },
    { id: "a3b",  src: `${BASE}images/projects/monsters/plan-oblique.jpg`,                                                   rot: -0.5, cat: "architecture", title: "Field of Monsters: The Gutterpillar",          year: "2024",      projectId: 3  },
    { id: "a3c",  src: `${BASE}images/projects/monsters/funny-drawing.jpg`,                                                  rot: -1.8, cat: "architecture", title: "Field of Monsters: The Gutterpillar",          year: "2024",      projectId: 3  },
    { id: "r1",   src: `${BASE}images/projects/full-scale/img7.jpg`,                                                         rot: -0.3, cat: "architecture", title: "Full-Scale Architectural Detail",               year: "2022",      projectId: 7  },
    { id: "v1",   src: `${BASE}images/projects/vigo/exploded-axon.jpg`,                                                      rot:  2.2, cat: "architecture", title: "Translating Vigo University",                   year: "2023",      projectId: 4  },
    { id: "e2",   src: `${BASE}images/projects/planetary-gardens/design-model.jpg`,                                          rot: -1.5, cat: "architecture", title: "Planetary Gardens: Remediating Downsview",      year: "2023",      projectId: 6  },
    { id: "ec1",  src: `${BASE}images/projects/exquisite-corpse/1.jpg`,                                                      rot:  0.5, cat: "architecture", title: "Exquisite Corpse",                             year: "2021",      projectId: 11 },
    { id: "sgc1", src: `${BASE}images/projects/sky-ground-corner/2.jpg`,                                                     rot: -1.2, cat: "architecture", title: "Sky, Ground, Corner",                          year: "2022",      projectId: 12 },
    { id: "sgc2", src: `${BASE}images/projects/sky-ground-corner/4.jpg`,                                                     rot:  1.3, cat: "architecture", title: "Sky, Ground, Corner",                          year: "2022",      projectId: 12 },
  ],
  education: [
    { id: "e1",   src: `${BASE}images/projects/walking-and-mapping/1.jpg`,                                                   rot:  1.0, cat: "education",    title: "Collective Walking and Mapping",               year: "2024",      projectId: 9  },
    { id: "sp1",  src: `${BASE}images/projects/teaching-saturday-program/satpro_drawing_1774104740671.jpg`,                  rot: -1.5, cat: "education",    title: "Teaching at the Saturday Program",             year: "2022–2025", projectId: 10 },
    { id: "sp2",  src: `${BASE}images/projects/teaching-saturday-program/DSC03802_Edit_-_Copy_1774104770115.jpg`,            rot:  1.0, cat: "education",    title: "Teaching at the Saturday Program",             year: "2022–2025", projectId: 10 },
  ],
  exhibition: [
    { id: "a1",   src: `${BASE}images/projects/loisaida/1.jpg`,                                                              rot: -1.2, cat: "exhibition",   title: "Archive for Loisaida",                         year: "2024–2025", projectId: 1  },
    { id: "x1",   src: `${BASE}images/projects/plant-doctor/250213%20Menschel%20A%204.jpg`,                                  rot:  2.0, cat: "exhibition",   title: "Plant Doctor 植物師",                          year: "2025",      projectId: 8  },
    { id: "h5",   src: `${BASE}images/projects/housing-analysis/housing4-left.jpg`,                                          rot: -1.0, cat: "exhibition",   title: "Housing Analysis",                             year: "2024",      projectId: 5  },
    { id: "l1",   src: `${BASE}images/projects/loisaida/thesis-diagram.jpg`,                                                 rot:  0.8, cat: "exhibition",   title: "Archive for Loisaida",                         year: "2024–2025", projectId: 1  },
    { id: "l2",   src: `${BASE}images/projects/loisaida/4.jpg`,                                                              rot:  1.3, cat: "exhibition",   title: "Archive for Loisaida",                         year: "2024–2025", projectId: 1  },
    { id: "l3",   src: `${BASE}images/projects/loisaida/5.jpg`,                                                              rot: -0.9, cat: "exhibition",   title: "Archive for Loisaida",                         year: "2024–2025", projectId: 1  },
    { id: "l4",   src: `${BASE}images/projects/loisaida/7.jpg`,                                                              rot:  1.6, cat: "exhibition",   title: "Archive for Loisaida",                         year: "2024–2025", projectId: 1  },
  ],
};

const DURATIONS: Record<Cat, number> = {
  architecture: 90,
  education:    90,
  exhibition:   90,
};

function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== "undefined" ? window.innerWidth < 768 : false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const h = (e: MediaQueryListEvent) => setM(e.matches);
    mq.addEventListener("change", h);
    setM(mq.matches);
    return () => mq.removeEventListener("change", h);
  }, []);
  return m;
}

function ImageCard({ node }: { node: ColNode }) {
  const [, navigate] = useLocation();
  const [hovered, setHovered] = useState(false);
  const cat = node.cat;

  return (
    <div style={{ padding: "0 20px 24px" }}>
      <div
        className="relative overflow-hidden cursor-pointer select-none"
        onClick={() => navigate(`/projects/${node.projectId}`)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={node.src}
          alt=""
          draggable={false}
          className="w-full block"
          style={{ pointerEvents: "none" }}
        />
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          style={{
            position: "absolute", inset: 0,
            background: CATS[cat].color + "d8",
            backdropFilter: "blur(1px)",
            display: "flex", flexDirection: "column",
            justifyContent: "space-between", padding: "10px 12px",
            pointerEvents: "none",
          }}
        >
          <p style={{ fontFamily: "inherit", fontSize: 10, fontStyle: "italic", lineHeight: 1.3, color: "#1c1c1c", margin: 0 }}>
            {node.title}
          </p>
          <p style={{ fontFamily: "inherit", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#555", margin: 0 }}>
            {node.year}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function ScrollStrip({ nodes, duration, paused }: { nodes: ColNode[]; duration: number; paused: boolean }) {
  const doubled = [...nodes, ...nodes];
  return (
    <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
      <div
        style={{
          animation: `columnsScrollUp ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {doubled.map((node, i) => (
          <ImageCard key={`${node.id}-${i}`} node={node} />
        ))}
      </div>
    </div>
  );
}

function ArchitectureColumn({ nodes, duration }: { nodes: ColNode[]; duration: number }) {
  const [paused, setPaused] = useState(false);
  const mid = Math.ceil(nodes.length / 2);
  const left = nodes.slice(0, mid);
  const right = nodes.slice(mid);
  const cat: Cat = "architecture";

  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderRight: "1px solid rgba(0,0,0,0.08)",
        backgroundColor: CATS[cat].color + "18",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="sticky top-0 z-10 px-5 pt-4 pb-3"
        style={{
          background: `linear-gradient(to bottom, ${CATS[cat].color}50 0%, ${CATS[cat].color}20 70%, transparent 100%)`,
          backdropFilter: "blur(4px)",
          flexShrink: 0,
        }}
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Courier Prime', monospace", color: CATS[cat].color, opacity: 0.9 }}
        >
          {CATS[cat].label}
        </span>
      </div>
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <ScrollStrip nodes={left}  duration={duration} paused={paused} />
        <ScrollStrip nodes={right} duration={duration} paused={paused} />
      </div>
    </div>
  );
}

function DesktopColumn({ cat, nodes, duration }: { cat: Cat; nodes: ColNode[]; duration: number }) {
  const [paused, setPaused] = useState(false);
  const doubled = [...nodes, ...nodes];

  const isLast = cat === "exhibition";
  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderRight: isLast ? "none" : "1px solid rgba(0,0,0,0.08)",
        backgroundColor: CATS[cat].color + "18",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="sticky top-0 z-10 px-5 pt-4 pb-3"
        style={{
          background: `linear-gradient(to bottom, ${CATS[cat].color}50 0%, ${CATS[cat].color}20 70%, transparent 100%)`,
          backdropFilter: "blur(4px)",
        }}
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Courier Prime', monospace", color: CATS[cat].color, opacity: 0.9 }}
        >
          {CATS[cat].label}
        </span>
      </div>

      <div
        style={{
          animation: `columnsScrollUp ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {doubled.map((node, i) => (
          <ImageCard key={`${node.id}-${i}`} node={node} />
        ))}
      </div>
    </div>
  );
}

function MobileSection({ cat, nodes }: { cat: Cat; nodes: ColNode[] }) {
  const [, navigate] = useLocation();
  return (
    <div style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
      <div
        className="px-4 pt-5 pb-2"
        style={{ backgroundColor: CATS[cat].color + "30" }}
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Courier Prime', monospace", color: CATS[cat].color }}
        >
          {CATS[cat].label}
        </span>
      </div>
      <div
        className="flex gap-3 overflow-x-auto px-4 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        {nodes.map(node => (
          <div
            key={node.id}
            className="flex-shrink-0 relative overflow-hidden cursor-pointer"
            style={{ width: 160 }}
            onClick={() => navigate(`/projects/${node.projectId}`)}
          >
            <img src={node.src} alt="" draggable={false} className="w-full block" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomepageColumns() {
  const isMobile = useIsMobile();

  return (
    <>
      <style>{`
        @keyframes columnsScrollUp {
          from { transform: translateY(0); }
          to   { transform: translateY(-50%); }
        }
      `}</style>

      {isMobile ? (
        <div style={{ backgroundColor: "#f5f2e8", paddingBottom: 48 }}>
          {(Object.keys(COL_NODES) as Cat[]).map(cat => (
            <MobileSection key={cat} cat={cat} nodes={COL_NODES[cat]} />
          ))}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr) minmax(0,1fr)",
            width: "100%",
            height: "calc(100vh - 92px)",
            backgroundColor: "#f5f2e8",
            overflow: "hidden",
          }}
        >
          <ArchitectureColumn
            nodes={COL_NODES.architecture}
            duration={DURATIONS.architecture}
          />
          {(["education", "exhibition"] as Cat[]).map(cat => (
            <DesktopColumn
              key={cat}
              cat={cat}
              nodes={COL_NODES[cat]}
              duration={DURATIONS[cat]}
            />
          ))}
        </div>
      )}
    </>
  );
}
