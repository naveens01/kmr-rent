"use client";

import Image from "next/image";
import { Phone, Mail, MessageCircle, Star } from "lucide-react";
import type { Agent } from "@/data/agents";

interface ContactAgentCardProps {
  agent: Agent;
}

export default function ContactAgentCard({ agent }: ContactAgentCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6 sticky top-24">
      <div className="text-center mb-6">
        <Image
          src={agent.photo}
          alt={agent.name}
          width={80}
          height={80}
          className="rounded-full object-cover mx-auto mb-3 border-4 border-primary/10"
        />
        <h3 className="font-semibold text-gray-900 text-lg">{agent.name}</h3>
        <p className="text-sm text-gray-500">KMR Groups</p>
        <div className="flex items-center justify-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(agent.rating) ? "text-gold fill-gold" : "text-gray-300"}`}
            />
          ))}
          <span className="text-sm font-medium text-gray-700 ml-1">{agent.rating}</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <textarea
          placeholder="I'm interested in this property..."
          rows={3}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
        />
      </div>

      <button className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all mb-3 flex items-center justify-center gap-2">
        <MessageCircle className="w-4 h-4" />
        Send Inquiry
      </button>

      <div className="flex gap-3">
        <a
          href="tel:6380555564"
          className="flex-1 py-2.5 border border-primary text-primary font-medium rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 text-sm"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <a
          href="mailto:thekmrgroups@gmail.com"
          className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-medium rounded-xl hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2 text-sm"
        >
          <Mail className="w-4 h-4" />
          Email
        </a>
      </div>
    </div>
  );
}
