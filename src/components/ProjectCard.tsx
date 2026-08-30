import { Link } from "wouter";
import { Project } from "@/lib/projects-data";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-card aspect-[4/5] block"
    >
      <Link href={`/projects/${project.id}`} className="absolute inset-0 z-20">
        <span className="sr-only">View {project.title}</span>
      </Link>
      
      <img 
        src={project.imageUrl} 
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <div className="flex justify-between items-end">
          <div>
            <div className="mb-3 flex items-center space-x-3">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold bg-black/50 px-3 py-1 backdrop-blur-sm">
                {project.category}
              </span>
              <span className="text-xs text-zinc-400">{project.year}</span>
            </div>
            <h3 className="font-display text-2xl lg:text-3xl text-white mb-2">{project.title}</h3>
            <p className="text-sm text-zinc-300 flex items-center">
              {project.location}
            </p>
          </div>
          
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
