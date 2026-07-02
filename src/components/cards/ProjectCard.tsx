"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, Building, Shield, BedDouble } from "lucide-react";
import type { Project } from "@/data/projects";
import { fadeInUp } from "@/components/ui/AnimatedSection";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors: Record<string, string> = {
    "New Launch": "bg-gold text-primary",
    "Under Construction": "bg-blue-500 text-white",
    "Ready to Move": "bg-green-500 text-white",
    "Pre-Launch": "bg-purple-500 text-white",
  };

  return (
    <motion.div variants={fadeInUp} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full ${statusColors[project.status] || "bg-gray-500 text-white"}`}>
            {project.status}
          </span>
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
            <Image
              src={project.builderLogo}
              alt={project.builder}
              width={24}
              height={24}
              className="rounded"
            />
            <span className="text-xs font-medium text-gray-700">{project.builder}</span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-primary transition-colors">
            {project.name}
          </h3>

          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              {project.location}, {project.city}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              Possession: {project.possessionDate}
            </div>
            <div className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-primary shrink-0" />
              {project.bhk}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            <Shield className="w-4 h-4 text-green-600" />
            <span className="text-xs text-gray-500 truncate">RERA: {project.reraId}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
