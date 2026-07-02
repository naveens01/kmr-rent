import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PropertyCard from "@/components/cards/PropertyCard";
import Pagination from "@/components/ui/Pagination";
import { StaggerGrid } from "@/components/ui/AnimatedSection";
import { properties } from "@/data/properties";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Buy Properties | KMR Groups",
  description: "Browse premium properties for sale across India. Apartments, villas, plots, and commercial spaces.",
};

export default function BuyPage() {
  return (
    <>
      <PageHeader
        title="Buy Properties"
        subtitle="Explore premium homes and contact KMR Groups directly for site visits and bookings."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Buy Properties" }]} />

        <div className="mb-8 relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-r from-primary via-primary-dark to-primary p-7 text-white shadow-2xl shadow-primary/25">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/30 blur-2xl" />
          <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <p className="text-gold font-semibold text-xs uppercase tracking-[0.2em]">KMR Groups</p>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold">Premium Property Assistance</h3>
            <p className="mt-2 text-white/80 max-w-2xl">
              Talk to our team directly for visits, best offers, and complete support from inquiry to booking.
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <a href="tel:6380555564" className="flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 text-gray-900 hover:bg-white transition-colors">
                <span className="rounded-lg bg-primary/10 p-2">
                  <Phone className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm font-semibold">6380555564</span>
              </a>
              <a href="mailto:thekmrgroups@gmail.com" className="flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 text-gray-900 hover:bg-white transition-colors">
                <span className="rounded-lg bg-primary/10 p-2">
                  <Mail className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm font-semibold">thekmrgroups@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 text-gray-900">
                <span className="rounded-lg bg-primary/10 p-2">
                  <MapPin className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm font-semibold">Coimbatore, Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{properties.length}</span> properties
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </StaggerGrid>

          <Pagination currentPage={1} totalPages={3} />
        </div>
      </div>
    </>
  );
}
