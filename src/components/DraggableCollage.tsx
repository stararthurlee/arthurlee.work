import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CollageImage {
  src: string;
  alt: string;
  initialX: number;
  initialY: number;
  rotate: number;
  width: number;
  zIndex: number;
}

const BASE = import.meta.env.BASE_URL;

const IMAGES: CollageImage[] = [
  { src: `${BASE}images/arch-01.png`, alt: "Concrete staircase", initialX: 40, initialY: 60, rotate: -2.5, width: 260, zIndex: 3 },
  { src: `${BASE}images/arch-02.png`, alt: "Architectural model", initialX: 320, initialY: 30, rotate: 1.8, width: 220, zIndex: 2 },
  { src: `${BASE}images/arch-03.png`, alt: "Modernist interior", initialX: 580, initialY: 90, rotate: -1.2, width: 290, zIndex: 4 },
  { src: `${BASE}images/arch-04.png`, alt: "Facade detail", initialX: 200, initialY: 200, rotate: 3.1, width: 200, zIndex: 1 },
  { src: `${BASE}images/arch-05.png`, alt: "Architectural drawing", initialX: 520, initialY: 260, rotate: -2.0, width: 240, zIndex: 5 },
  { src: `${BASE}images/arch-06.png`, alt: "Landscape pavilion", initialX: 80, initialY: 310, rotate: 1.4, width: 270, zIndex: 2 },
  { src: `${BASE}images/hero-bg.png`, alt: "Atmospheric interior", initialX: 750, initialY: 40, rotate: -0.8, width: 230, zIndex: 3 },
  { src: `${BASE}images/abstract-texture.png`, alt: "Material texture", initialX: 420, initialY: 180, rotate: 2.5, width: 180, zIndex: 6 },
];

export function DraggableCollage() {
  const [expanded, setExpanded] = useState<CollageImage | null>(null);
  const [zCounters, setZCounters] = useState<number[]>(IMAGES.map((img) => img.zIndex));
  const maxZ = useRef(IMAGES.length + 10);
  const isDragging = useRef(false);

  const bringToFront = (index: number) => {
    maxZ.current += 1;
    setZCounters((prev) => {
      const next = [...prev];
      next[index] = maxZ.current;
      return next;
    });
  };

  return (
    <>
      {/* Collage area */}
      <div className="relative w-full select-none overflow-hidden" style={{ height: "70vh", minHeight: 400 }}>
        {IMAGES.map((img, i) => (
          <DraggableImage
            key={img.src}
            img={img}
            zIndex={zCounters[i]}
            onPointerDown={() => bringToFront(i)}
            onClick={() => {
              if (!isDragging.current) setExpanded(img);
            }}
            onDragStart={() => { isDragging.current = true; }}
            onDragEnd={() => { setTimeout(() => { isDragging.current = false; }, 50); }}
          />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/90 backdrop-blur-sm cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(null)}
          >
            <motion.img
              src={expanded.src}
              alt={expanded.alt}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-w-[90vw] max-h-[90vh] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-6 right-8 text-foreground/50 hover:text-foreground text-2xl font-light tracking-wider transition-colors"
              onClick={() => setExpanded(null)}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface DraggableImageProps {
  img: CollageImage;
  zIndex: number;
  onPointerDown: () => void;
  onClick: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

function DraggableImage({ img, zIndex, onPointerDown, onClick, onDragStart, onDragEnd }: DraggableImageProps) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0}
      initial={{ x: img.initialX, y: img.initialY, rotate: img.rotate }}
      whileDrag={{ scale: 1.03, cursor: "grabbing" }}
      onPointerDown={onPointerDown}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className="absolute top-0 left-0 cursor-grab group"
      style={{ zIndex, width: img.width }}
    >
      <div className="relative shadow-md transition-shadow duration-200 group-hover:shadow-xl overflow-hidden bg-muted">
        <img
          src={img.src}
          alt={img.alt}
          draggable={false}
          className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
          style={{ display: "block", pointerEvents: "none" }}
        />
      </div>
    </motion.div>
  );
}
