"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Home, IndianRupee, BedDouble } from "lucide-react";

const cities = ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Chennai", "Pune", "Gurugram", "Noida"];
const propertyTypes = ["Apartment", "Villa", "Independent House", "Plot", "Commercial"];
const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"];
const budgetOptions = ["₹20L - ₹40L", "₹40L - ₹80L", "₹80L - ₹1.5Cr", "₹1.5Cr - ₹3Cr", "₹3Cr+"];

interface SearchBarProps {
  variant?: "hero" | "page";
}

export default function SearchBar({ variant = "hero" }: SearchBarProps) {
  const [activeTab, setActiveTab] = useState<"buy" | "rent">("buy");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className={`${variant === "hero" ? "w-full max-w-5xl" : "w-full"}`}
    >
      <div className="bg-white rounded-2xl shadow-2xl shadow-primary/10 border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          {(["buy", "rent"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-sm font-semibold uppercase tracking-wide transition-all ${
                activeTab === tab
                  ? "text-primary bg-primary/5 border-b-2 border-primary"
                  : "text-gray-500 hover:text-primary hover:bg-gray-50"
              }`}
            >
              {tab === "buy" ? "Buy" : "Rent"}
            </button>
          ))}
        </div>

        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-1">
              <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> City
              </label>
              <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Locality
              </label>
              <input
                type="text"
                placeholder="Enter locality"
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="lg:col-span-1">
              <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                <Home className="w-3 h-3" /> Property Type
              </label>
              <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="">All Types</option>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                <IndianRupee className="w-3 h-3" /> Budget
              </label>
              <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="">Any Budget</option>
                {budgetOptions.map((budget) => (
                  <option key={budget} value={budget}>{budget}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                <BedDouble className="w-3 h-3" /> BHK
              </label>
              <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="">Any BHK</option>
                {bhkOptions.map((bhk) => (
                  <option key={bhk} value={bhk}>{bhk}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1 flex items-end">
              <button className="w-full py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
