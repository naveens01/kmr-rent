"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Send } from "lucide-react";

export default function ContactForm() {
  return (
    <AnimatedSection>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">First Name</label>
            <input
              type="text"
              placeholder="John"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Last Name</label>
            <input
              type="text"
              placeholder="Doe"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Phone</label>
          <input
            type="tel"
            placeholder="6380555564"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Subject</label>
          <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
            <option>General Inquiry</option>
            <option>Buy a Property</option>
            <option>Rent a Property</option>
            <option>List My Property</option>
            <option>Partnership</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Message</label>
          <textarea
            rows={5}
            placeholder="Tell us how we can help you..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25"
        >
          <Send className="w-4 h-4" />
          Send Message
        </button>
      </form>
    </AnimatedSection>
  );
}
