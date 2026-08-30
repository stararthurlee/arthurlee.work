import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { listProjects } from "@/lib/projects-data";

const FOLDERS = [
  { key: "all",          label: "All",          color: "#f5f2e8", tabPct: 4,  tabPctMobile: 2  },
  { key: "architecture", label: "Architecture", color: "#adc9be", tabPct: 28, tabPctMobile: 22 },
  { key: "education",    label: "Education",    color: "#e9b4ae", tabPct: 54, tabPctMobile: 43 },
  { key: "exhibition",   label: "Exhibition",   color: "#e8d96e", tabPct: 76, tabPctMobile: 62 },
] as const;

const TAB_H        = 42;
const GAP          = 56;
const GAP_MOBILE   = 46;

export default function Projects() {
  const projects = listProjects();
  const [filter, setFilter] = useState<string>("all");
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

  const gap    = isMobile ? GAP_MOBILE : GAP;
  const header = (FOLDERS.length - 1) * gap + TAB_H;

  const filtered = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  const activeColor = FOLDERS.find(f => f.key === filter)?.color ?? FOLDERS[0].color;

  return (
    <PageTransition className="min-h-screen" style={{ backgroundColor: "#f8f7f4" }}>
      <div className="max-w-screen-xl mx-auto px-6 pt-4 md:pt-8">
        <div className="relative" style={{ height: `${header}px` }}>

          {FOLDERS.map((folder, i) => {
            const isActive = filter === folder.key;
            const top = i * gap;
            const leftPct = isMobile ? folder.tabPctMobile : folder.tabPct;

            return (
              <div key={folder.key}>
                <div
                  className="absolute left-0 right-0"
                  style={{
                    top: `${top + TAB_H}px`,
                    bottom: 0,
                    backgroundColor: folder.color,
                    zIndex: isActive ? 50 : i + 1,
                    borderRadius: "3px 3px 0 0",
                    boxShadow: "0 -1px 3px rgba(0,0,0,0.06)",
                  }}
                />

                <div
                  className="absolute cursor-pointer select-none"
                  onClick={() => setFilter(folder.key)}
                  style={{
                    top: `${top}px`,
                    left: `${leftPct}%`,
                    height: `${TAB_H}px`,
                    zIndex: 100 + i,
                  }}
                >
                  <div
                    className="h-full flex items-center justify-center whitespace-nowrap"
                    style={{
                      backgroundColor: folder.color,
                      borderRadius: "10px 10px 0 0",
                      padding: isMobile ? "0 14px" : "0 28px",
                      minWidth: isMobile ? "80px" : "110px",
                    }}
                  >
                    <span
                      className="tracking-[0.14em] uppercase"
                      style={{
                        fontFamily: "'Courier Prime', monospace",
                        fontWeight: isActive ? 700 : 400,
                        color: "#333",
                        fontSize: isMobile ? 10 : 12,
                      }}
                    >
                      {folder.label}
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        <div
          className="relative"
          style={{
            backgroundColor: activeColor,
            minHeight: "calc(100vh - 250px)",
            zIndex: 51,
            padding: "20px 0 80px",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {filtered.length === 0 ? (
                <div className="px-8 py-16 text-sm" style={{ color: "rgba(0,0,0,0.35)" }}>
                  No projects in this category.
                </div>
              ) : (
                filtered.map((project, idx) => (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <div
                      className="group flex items-baseline px-8 py-4 cursor-pointer transition-colors"
                      style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}
                    >
                      <span
                        className="w-14 shrink-0 text-xs"
                        style={{ color: "rgba(0,0,0,0.35)", fontFamily: "'Courier Prime', monospace" }}
                      >
                        {project.year}
                      </span>
                      <span
                        className="flex-grow text-sm italic group-hover:opacity-50 transition-opacity"
                        style={{ fontFamily: "'Courier Prime', monospace", fontWeight: 400, color: "#222" }}
                      >
                        {project.title}
                      </span>
                      <span
                        className="hidden md:block text-xs capitalize"
                        style={{ color: "rgba(0,0,0,0.3)", fontFamily: "'Courier Prime', monospace" }}
                      >
                        {project.category}
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
