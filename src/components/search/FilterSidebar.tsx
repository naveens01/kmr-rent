"use client";

import { SlidersHorizontal } from "lucide-react";

export default function FilterSidebar() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-gray-900 text-lg">Filters</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">City</label>
          <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Cities</option>
            <option>Bengaluru</option>
            <option>Mumbai</option>
            <option>Delhi NCR</option>
            <option>Hyderabad</option>
            <option>Chennai</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Property Type</label>
          <div className="space-y-2">
            {["Apartment", "Villa", "Independent House", "Plot", "Commercial"].map((type) => (
              <label key={type} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                {type}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Budget</label>
          <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>Any Budget</option>
            <option>₹20L - ₹40L</option>
            <option>₹40L - ₹80L</option>
            <option>₹80L - ₹1.5Cr</option>
            <option>₹1.5Cr - ₹3Cr</option>
            <option>₹3Cr+</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">BHK</label>
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "4", "4+"].map((bhk) => (
              <button
                key={bhk}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
              >
                {bhk} BHK
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Area (sq.ft)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Min"
              className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              type="text"
              placeholder="Max"
              className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Furnishing</label>
          <div className="space-y-2">
            {["Furnished", "Semi-Furnished", "Unfurnished"].map((f) => (
              <label key={f} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="radio" name="furnishing" className="text-primary focus:ring-primary" />
                {f}
              </label>
            ))}
          </div>
        </div>

        <button className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all">
          Apply Filters
        </button>
        <button className="w-full py-3 text-primary font-medium text-sm hover:underline">
          Clear All Filters
        </button>
      </div>
    </div>
  );
}
