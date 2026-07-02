"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
}

export default function Pagination({ currentPage = 1, totalPages = 5 }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-all">
        <ChevronLeft className="w-4 h-4" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`w-10 h-10 rounded-xl font-medium text-sm transition-all ${
            page === currentPage
              ? "bg-primary text-white shadow-lg shadow-primary/25"
              : "border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
          }`}
        >
          {page}
        </button>
      ))}
      <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-all">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
