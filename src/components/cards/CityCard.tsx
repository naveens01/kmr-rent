"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Building2 } from "lucide-react";
import type { City } from "@/data/cities";
import { fadeInUp } from "@/components/ui/AnimatedSection";

interface CityCardProps {
  city: City;
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <motion.div variants={fadeInUp} className="group">
      <Link href="/buy" className="block">
        <div className="relative h-48 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <Image
            src={city.image}
            alt={city.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-bold text-lg">{city.name}</h3>
            <div className="flex items-center justify-between mt-1">
              <span className="text-white/80 text-sm flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {city.properties.toLocaleString()} properties
              </span>
              <span className="text-gold text-sm font-semibold">Prime Locations</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
