"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, BedDouble, Bath, Car, Maximize, Star } from "lucide-react";
import type { Property } from "@/data/properties";
import { fadeInUp } from "@/components/ui/AnimatedSection";

interface PropertyCardProps {
  property: Property;
  hidePrice?: boolean;
}

export default function PropertyCard({ property, hidePrice = true }: PropertyCardProps) {
  const detailHref = property.id.startsWith("r")
    ? `/properties/${property.id}?mode=rent`
    : `/properties/${property.id}`;

  return (
    <motion.div variants={fadeInUp} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20 hover:-translate-y-1">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {property.featured && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-primary text-xs font-bold rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" /> Featured
            </span>
          )}

          <button className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-red-500 transition-all">
            <Heart className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-4">
            <span className="px-2.5 py-1 bg-primary/90 text-white text-xs font-medium rounded-lg">
              {property.type}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900 text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
              {property.name}
            </h3>
          </div>

          <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="line-clamp-1">{property.locality}, {property.city}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4 mb-4">
            <span className="flex items-center gap-1">
              <BedDouble className="w-4 h-4 text-primary" /> {property.bhk} BHK
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-primary" /> {property.bathrooms}
            </span>
            <span className="flex items-center gap-1">
              <Car className="w-4 h-4 text-primary" /> {property.parking}
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="w-4 h-4 text-primary" /> {property.area} sq.ft
            </span>
          </div>

          <Link
            href={detailHref}
            className="block w-full py-2.5 text-center bg-primary/5 text-primary font-semibold rounded-xl hover:bg-primary hover:text-white transition-all"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
