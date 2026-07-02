"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Search,
  Users,
  FileCheck,
  Headphones,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { fadeInUp } from "@/components/ui/AnimatedSection";

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Search,
  Users,
  FileCheck,
  Headphones,
  TrendingUp,
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  const Icon = iconMap[icon] || Shield;

  return (
    <motion.div variants={fadeInUp}>
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all group h-full">
        <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all">
          <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
        </div>
        <h3 className="font-semibold text-gray-900 text-lg mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
