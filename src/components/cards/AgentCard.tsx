"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Phone, Mail } from "lucide-react";
import type { Agent } from "@/data/agents";
import { fadeInUp } from "@/components/ui/AnimatedSection";

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <motion.div variants={fadeInUp} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20 hover:-translate-y-1">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={agent.photo}
            alt={agent.name}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-bold text-xl">{agent.name}</h3>
            <p className="text-white/80 text-sm">{agent.company}</p>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(agent.rating) ? "text-gold fill-gold" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">{agent.rating}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-lg font-bold text-primary">{agent.experience}+</p>
              <p className="text-xs text-gray-500">Years Exp.</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-lg font-bold text-primary">{agent.propertiesSold}</p>
              <p className="text-xs text-gray-500">Sold</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {agent.specialties.map((s) => (
              <span key={s} className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-medium rounded-full">
                {s}
              </span>
            ))}
          </div>

          <button className="w-full py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" />
            Contact Agent
          </button>
        </div>
      </div>
    </motion.div>
  );
}
