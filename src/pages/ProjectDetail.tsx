import { useRef, useState, useCallback, useEffect } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition, FadeIn } from "@/components/layout/PageTransition";
import { getProject } from "@/lib/projects-data";

const BASE = import.meta.env.BASE_URL;

const CATEGORY_BG: Record<string, string> = {
  architecture: "#adc9bea6",
  education:    "#e9b4aea6",
  exhibition:   "#e8d96ea6",
};

const PAPER_NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`;

const PROJECT_IMAGES: Record<number, { grid2x2?: string[]; stack2?: string[]; singles: string[]; row2?: string[]; gridAtEnd?: boolean }> = {
  1: {
    singles: [
      `${BASE}images/projects/loisaida/1.jpg`,
      `${BASE}images/projects/loisaida/2.jpg`,
      `${BASE}images/projects/loisaida/3.jpg`,
      `${BASE}images/projects/loisaida/4.jpg`,
      `${BASE}images/projects/loisaida/5.jpg`,
      `${BASE}images/projects/loisaida/6.jpg`,
      `${BASE}images/projects/loisaida/7.jpg`,
      `${BASE}images/projects/loisaida/8.jpg`,
      `${BASE}images/projects/loisaida/9.jpg`,
      `${BASE}images/projects/loisaida/booklet.jpg`,
      `${BASE}images/projects/loisaida/thesis-diagram.jpg`,
      `${BASE}images/projects/loisaida/maps-clts-02.jpg`,
      `${BASE}images/projects/loisaida/maps-clts-01.jpg`,
    ],
    stack2: [
      `${BASE}images/projects/loisaida/archive-wall.jpg`,
      `${BASE}images/projects/loisaida/newspapers.jpg`,
    ],
  },
  2: {
    singles: [
      `${BASE}images/projects/potentials/371.jpg`,
      `${BASE}images/projects/potentials/371%20(2).jpg`,
      `${BASE}images/projects/potentials/20250909_377_SectionView%20(In-Unit-Battery).jpg`,
      `${BASE}images/projects/potentials/15.png`,
      `${BASE}images/projects/potentials/15%20-%20Copy.png`,
      `${BASE}images/projects/potentials/15%20-%20Copy%20(2).png`,
    ],
  },
  3: {
    singles: [
      `${BASE}images/projects/monsters/plan-oblique.jpg`,
      `${BASE}images/projects/monsters/site-plan.jpg`,
      `${BASE}images/projects/monsters/funny-drawing.jpg`,
      `${BASE}images/projects/monsters/plans.jpg`,
      `${BASE}images/projects/monsters/sections.jpg`,
    ],
  },
  4: {
    singles: [],
    row2: [
      `${BASE}images/projects/vigo/exploded-axon.jpg`,
      `${BASE}images/projects/vigo/isometric-1.jpg`,
      `${BASE}images/projects/vigo/studio-model.jpg`,
      `${BASE}images/projects/vigo/section-1.jpg`,
      `${BASE}images/projects/vigo/section-2.jpg`,
      `${BASE}images/projects/vigo/interior-1.jpg`,
      `${BASE}images/projects/vigo/exterior-2.jpg`,
      `${BASE}images/projects/vigo/exterior-1.jpg`,
      `${BASE}images/projects/vigo/parti-2.jpg`,
      `${BASE}images/projects/vigo/parti-3.jpg`,
    ],
  },
  5: {
    singles: [
      `${BASE}images/projects/housing-analysis/housing1-1.jpg`,
      `${BASE}images/projects/housing-analysis/housing2-trimmed.jpg`,
      `${BASE}images/projects/housing-analysis/housing3-black.jpg`,
      `${BASE}images/projects/housing-analysis/housing3-white.jpg`,
      `${BASE}images/projects/housing-analysis/housing4-left.jpg`,
      `${BASE}images/projects/housing-analysis/housing4-right.jpg`,
    ],
  },
  6: {
    singles: [
      `${BASE}images/projects/planetary-gardens/design-model.jpg`,
      `${BASE}images/projects/planetary-gardens/collage-model.jpg`,
      `${BASE}images/projects/planetary-gardens/historic-plan.jpg`,
      `${BASE}images/projects/planetary-gardens/design-plan.jpg`,
      `${BASE}images/projects/planetary-gardens/section-01.jpg`,
      `${BASE}images/projects/planetary-gardens/section-02.jpg`,
      `${BASE}images/projects/planetary-gardens/section-03.jpg`,
    ],
    stack2: [
      `${BASE}images/projects/planetary-gardens/timeline.jpg`,
      `${BASE}images/projects/planetary-gardens/phyto-chart.jpg`,
      `${BASE}images/projects/planetary-gardens/watershed-diagram.jpg`,
    ],
  },
  7: {
    singles: [
      `${BASE}images/projects/full-scale/img7.jpg`,
      `${BASE}images/projects/full-scale/img5.jpg`,
      `${BASE}images/projects/full-scale/rebar-v2.jpg`,
    ],
    grid2x2: [
      `${BASE}images/projects/full-scale/img1.jpg`,
      `${BASE}images/projects/full-scale/img2.jpg`,
      `${BASE}images/projects/full-scale/img3.jpg`,
      `${BASE}images/projects/full-scale/img4.jpg`,
    ],
    gridAtEnd: true,
  },
  8: {
    singles: [
      `${BASE}images/projects/plant-doctor/250213%20Menschel%20A%204.jpg`,
      `${BASE}images/projects/plant-doctor/PlantDoctor_Spreads.jpg`,
    ],
  },
  9: {
    singles: [
      `${BASE}images/projects/walking-and-mapping/1.jpg`,
      `${BASE}images/projects/walking-and-mapping/2.jpg`,
      `${BASE}images/projects/walking-and-mapping/3.jpg`,
    ],
  },
  10: {
    singles: [
      `${BASE}images/projects/teaching-saturday-program/satpro_drawing_1774104740671.jpg`,
      `${BASE}images/projects/teaching-saturday-program/IMG_0335_copy_1774104743764.jpg`,
      `${BASE}images/projects/teaching-saturday-program/IMG_0325_1774104748115.jpg`,
      `${BASE}images/projects/teaching-saturday-program/IMG_0329_copy_1774104750837.jpg`,
      `${BASE}images/projects/teaching-saturday-program/IMG_0342_1774104755113.jpg`,
      `${BASE}images/projects/teaching-saturday-program/all_hands_on_deck_satpro_1774104762357.jpg`,
      `${BASE}images/projects/teaching-saturday-program/tompkins_satpro_1774104767656.jpg`,
      `${BASE}images/projects/teaching-saturday-program/DSC03802_Edit_-_Copy_1774104770115.jpg`,
    ],
  },
  11: {
    singles: [
      `${BASE}images/projects/exquisite-corpse/1.jpg`,
      `${BASE}images/projects/exquisite-corpse/2.jpg`,
      `${BASE}images/projects/exquisite-corpse/3.jpg`,
    ],
  },
  12: {
    singles: [
      `${BASE}images/projects/sky-ground-corner/1.jpg`,
      `${BASE}images/projects/sky-ground-corner/2.jpg`,
      `${BASE}images/projects/sky-ground-corner/6.jpg`,
      `${BASE}images/projects/sky-ground-corner/4.jpg`,
      `${BASE}images/projects/sky-ground-corner/9.png`,
      `${BASE}images/projects/sky-ground-corner/3.jpg`,
      `${BASE}images/projects/sky-ground-corner/7.jpg`,
      `${BASE}images/projects/sky-ground-corner/5.jpg`,
      `${BASE}images/projects/sky-ground-corner/8.png`,
      `${BASE}images/projects/sky-ground-corner/10.png`,
    ],
  },
};


export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id ? parseInt(params.id, 10) : 0;

  const project = getProject(projectId);

  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxSrc(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const draggingSlider = useRef(false);
  const [sliderVal, setSliderVal] = useState(0);

  const scrollRef2 = useRef<HTMLDivElement>(null);
  const sliderTrackRef2 = useRef<HTMLDivElement>(null);
  const draggingSlider2 = useRef(false);
  const [sliderVal2, setSliderVal2] = useState(0);

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setSliderVal(max > 0 ? Math.round((el.scrollLeft / max) * 1000) : 0);
  }, []);

  const applySliderPct = useCallback((clientX: number) => {
    const rect = sliderTrackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const val = Math.round(pct * 1000);
    setSliderVal(val);
    const el = scrollRef.current;
    if (el) el.scrollLeft = pct * (el.scrollWidth - el.clientWidth);
  }, []);

  const onSliderDown = useCallback((e: React.PointerEvent) => {
    draggingSlider.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    applySliderPct(e.clientX);
  }, [applySliderPct]);

  const onScroll2 = useCallback(() => {
    const el = scrollRef2.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setSliderVal2(max > 0 ? Math.round((el.scrollLeft / max) * 1000) : 0);
  }, []);

  const applySliderPct2 = useCallback((clientX: number) => {
    const rect = sliderTrackRef2.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const val = Math.round(pct * 1000);
    setSliderVal2(val);
    const el = scrollRef2.current;
    if (el) el.scrollLeft = pct * (el.scrollWidth - el.clientWidth);
  }, []);

  const onSliderDown2 = useCallback((e: React.PointerEvent) => {
    draggingSlider2.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    applySliderPct2(e.clientX);
  }, [applySliderPct2]);

  const onSliderMove = useCallback((e: React.PointerEvent) => {
    if (!draggingSlider.current) return;
    applySliderPct(e.clientX);
  }, [applySliderPct]);
  const onSliderUp = useCallback(() => { draggingSlider.current = false; }, []);

  const onSliderMove2 = useCallback((e: React.PointerEvent) => {
    if (!draggingSlider2.current) return;
    applySliderPct2(e.clientX);
  }, [applySliderPct2]);
  const onSliderUp2 = useCallback(() => { draggingSlider2.current = false; }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
        <p>Project not found.</p>
      </div>
    );
  }

  const paragraphs = project.description.split("\n").filter(Boolean);
  const images = PROJECT_IMAGES[project.id];
  const bgColor = CATEGORY_BG[project.category] ?? "#f8f7f4";

  return (
    <PageTransition
      className="min-h-screen pb-32"
      style={{
        backgroundColor: bgColor,
        backgroundImage: PAPER_NOISE,
        backgroundRepeat: "repeat",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-6 pt-20 md:pt-28" />

      {/* ── Second image row (if present) — shown first ─────── */}
      {images?.row2 && (
        <FadeIn delay={0.1}>
          <div
            ref={scrollRef2}
            onScroll={onScroll2}
            className="w-full flex gap-3 overflow-x-auto px-6"
            style={{
              height: "58vh",
              minHeight: 320,
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {images.row2.map((src, i) => (
              <img
                key={i}
                src={src}
                className="flex-shrink-0 h-full cursor-zoom-in"
                style={{ width: "auto", maxWidth: "none" }}
                alt=""
                onClick={() => setLightboxSrc(src)}
              />
            ))}
          </div>
          <div className="px-6 pt-5 mb-12">
            <div
              ref={sliderTrackRef2}
              className="relative h-7 flex items-center cursor-col-resize select-none"
              onPointerDown={onSliderDown2}
              onPointerMove={onSliderMove2}
              onPointerUp={onSliderUp2}
              onPointerCancel={onSliderUp2}
            >
              <div className="absolute inset-x-0 h-px bg-white/50" />
              <div
                className="absolute left-0 h-px bg-white transition-none"
                style={{ width: `${sliderVal2 / 10}%` }}
              />
              <div
                className="absolute w-[2px] h-4 bg-foreground transition-none"
                style={{ left: `${sliderVal2 / 10}%` }}
              />
            </div>
          </div>
        </FadeIn>
      )}

      {/* ── Horizontal image scroll strip ────────────────────── */}
      {(!images || images.singles.length > 0 || !!images.grid2x2 || !!images.stack2) && (
      <FadeIn>
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="w-full flex gap-3 overflow-x-auto px-6"
          style={{
            height: "58vh",
            minHeight: 320,
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {images ? (
            <>
              {images.singles.map((src, i) => (
                <img
                  key={`s${i}`}
                  src={src}
                  className="flex-shrink-0 h-full cursor-zoom-in"
                  style={{ width: "auto", maxWidth: "none" }}
                  alt=""
                  onClick={() => setLightboxSrc(src)}
                />
              ))}
              {images.stack2 && (
                <div className="flex-shrink-0 h-full flex flex-col gap-3" style={{ width: "45vh", minWidth: 200 }}>
                  {images.stack2.map((src, i) => (
                    <img
                      key={`st${i}`}
                      src={src}
                      className="w-full flex-1 min-h-0 cursor-zoom-in"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                      alt=""
                      onClick={() => setLightboxSrc(src)}
                    />
                  ))}
                </div>
              )}
              {images.grid2x2 && (
                <div
                  className="flex-shrink-0 h-full grid grid-cols-2 gap-1"
                  style={{ aspectRatio: "1/1" }}
                >
                  {images.grid2x2.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      className="w-full h-full object-cover cursor-zoom-in"
                      alt=""
                      onClick={() => setLightboxSrc(src)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            [0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex-shrink-0 h-full bg-muted flex items-center justify-center"
                style={{ width: "auto", aspectRatio: "4/3" }}
              >
                <span className="text-[10px] tracking-widest uppercase text-muted-foreground/30 px-4 text-center">
                  Image coming soon
                </span>
              </div>
            ))
          )}
        </div>

        {/* ── Slider ───────────────────────────────────────── */}
        <div className="px-6 pt-5 mb-48 md:mb-64">
          <div
            ref={sliderTrackRef}
            className="relative h-7 flex items-center cursor-col-resize select-none"
            onPointerDown={onSliderDown}
            onPointerMove={onSliderMove}
            onPointerUp={onSliderUp}
            onPointerCancel={onSliderUp}
          >
            <div className="absolute inset-x-0 h-px bg-white/50" />
            <div
              className="absolute left-0 h-px bg-white transition-none"
              style={{ width: `${sliderVal / 10}%` }}
            />
            <div
              className="absolute w-[2px] h-4 bg-foreground transition-none"
              style={{ left: `${sliderVal / 10}%` }}
              />
            </div>
          </div>
        </FadeIn>
      )}

      <div className="max-w-screen-xl mx-auto px-6 mt-48 md:mt-64">
        {/* ── Title + Body — fade in together on scroll ───────── */}
        <FadeIn duration={5.6} once={false}>
          <h1
            className="font-normal italic md:whitespace-nowrap md:overflow-hidden md:text-ellipsis mb-14 md:mb-20"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.5rem)" }}
          >
            {project.title}
          </h1>

          {/* ── Body ─────────────────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">

            {/* Description */}
            <div className="md:col-span-7 lg:col-span-8 order-2 md:order-1">
              <div className="space-y-5 text-sm md:text-[15px] leading-relaxed text-foreground max-w-2xl">
                {paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Sidebar metadata */}
            <div className="md:col-span-5 lg:col-span-4 order-1 md:order-2">
            <div className="sticky top-28 space-y-6 text-[12px] leading-relaxed border-t border-border pt-6">

              {project.studio && (
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Studio</div>
                  <div>{project.studio}</div>
                </div>
              )}

              {project.instructor && (
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Instructor</div>
                  <div>{project.instructor}</div>
                </div>
              )}

              {project.collaborators && (
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">With</div>
                  <div>{project.collaborators}</div>
                </div>
              )}

              {project.location && (
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Location</div>
                  <div>{project.location}</div>
                </div>
              )}

              {project.dateLabel && (
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Date</div>
                  <div>{project.dateLabel}</div>
                </div>
              )}

            </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxSrc(null)}
            style={{ backgroundColor: "rgba(0,0,0,0.92)", cursor: "zoom-out" }}
          >
            <motion.img
              src={lightboxSrc}
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[92vw] max-h-[92vh] object-contain select-none"
              onClick={(e) => e.stopPropagation()}
              alt=""
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
