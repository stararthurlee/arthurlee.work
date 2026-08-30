import { Link } from "wouter";
import { Project } from "@/lib/projects-data";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProjectRowProps {
  project: Project;
  index: number;
  showPreview?: boolean;
}

export function ProjectRow({ project, index, showPreview = true }: ProjectRowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!showPreview) return;
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const formattedIndex = (index + 1).toString().padStart(2, '0');

  return (
    <div 
      className="relative border-b border-border group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <Link href={`/projects/${project.id}`} className="block py-4 md:py-6">
        <div className="grid grid-cols-12 gap-4 items-baseline text-sm md:text-base transition-colors group-hover:text-muted-foreground">
          <div className="col-span-2 md:col-span-1 text-muted-foreground text-xs md:text-sm">{project.year}</div>
          <div className="col-span-10 md:col-span-9 font-medium italic group-hover:text-foreground transition-colors">{project.title}</div>
          <div className="col-span-6 md:col-span-2 hidden md:block capitalize text-muted-foreground">{project.category}</div>
        </div>
      </Link>

      {/* Floating Image Preview */}
      {showPreview && isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed z-50 pointer-events-none w-64 md:w-80 aspect-[4/3] bg-muted overflow-hidden shadow-2xl"
          style={{
            left: mousePos.x,
            top: mousePos.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}
    </div>
  );
}
