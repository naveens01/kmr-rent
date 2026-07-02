"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Home,
  Map,
  Briefcase,
  Store,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { fadeInUp } from "@/components/ui/AnimatedSection";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Home,
  House: Home,
  Map,
  Briefcase,
  Store,
  Warehouse,
};

interface CategoryCardProps {
  name: string;
  icon: string;
  count: number;
  image: string;
}

export default function CategoryCard({ name, icon, count, image }: CategoryCardProps) {
  const Icon = iconMap[icon] || Building2;

  return (
    <motion.div variants={fadeInUp} className="group">
      <Link href="/buy" className="block">
        <div className="relative h-40 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 14vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-sm">{name}</h3>
            <p className="text-white/70 text-xs mt-1">{count.toLocaleString()}+ listings</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
