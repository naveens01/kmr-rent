"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/data/blog";
import { fadeInUp } from "@/components/ui/AnimatedSection";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div variants={fadeInUp}>
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all h-full flex flex-col">
        <Quote className="w-8 h-8 text-gold/40 mb-4" />
        <p className="text-gray-600 leading-relaxed flex-1 mb-6">
          &ldquo;{testimonial.text}&rdquo;
        </p>
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < testimonial.rating ? "text-gold fill-gold" : "text-gray-300"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">{testimonial.name}</p>
            <p className="text-sm text-gray-500">{testimonial.location} &middot; {testimonial.property}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
