"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-6 border border-gold/30">
              India&apos;s #1 Property Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Find Your Dream{" "}
            <span className="text-gold">Home</span> in India
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 mb-10 max-w-xl"
          >
            Discover 50,000+ verified properties across 10 cities. Buy, rent, or invest with confidence through India&apos;s most trusted real estate platform.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full max-w-5xl"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/30 bg-white/15 p-6 backdrop-blur-xl shadow-2xl shadow-black/20">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />
            <div className="relative">
              <p className="text-gold font-semibold tracking-wide text-sm uppercase">
                KMR Groups - Direct Customer Assistance
              </p>
              <h3 className="mt-1 text-white text-2xl font-bold">
                Contact Us for Property Visits & Booking Support
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <a
                  href="tel:6380555564"
                  className="flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 text-gray-900 hover:bg-white transition-colors"
                >
                  <span className="rounded-lg bg-primary/10 p-2">
                    <Phone className="h-4 w-4 text-primary" />
                  </span>
                  <span className="text-sm font-semibold">6380555564</span>
                </a>
                <a
                  href="mailto:thekmrgroups@gmail.com"
                  className="flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 text-gray-900 hover:bg-white transition-colors"
                >
                  <span className="rounded-lg bg-primary/10 p-2">
                    <Mail className="h-4 w-4 text-primary" />
                  </span>
                  <span className="text-sm font-semibold truncate">thekmrgroups@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 text-gray-900">
                  <span className="rounded-lg bg-primary/10 p-2">
                    <MapPin className="h-4 w-4 text-primary" />
                  </span>
                  <span className="text-sm font-semibold">Coimbatore, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-8 mt-10 text-white/70 text-sm"
        >
          {[
            { value: "50K+", label: "Properties" },
            { value: "10+", label: "Cities" },
            { value: "500+", label: "Agents" },
            { value: "1M+", label: "Users" },
          ].map((stat) => (
            <div key={stat.label}>
              <span className="text-2xl font-bold text-white">{stat.value}</span>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
