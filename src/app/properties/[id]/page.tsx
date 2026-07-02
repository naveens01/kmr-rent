import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyCard from "@/components/cards/PropertyCard";
import ContactAgentCard from "@/components/property/ContactAgentCard";
import { properties, rentalProperties } from "@/data/properties";
import { agents } from "@/data/agents";
import { nearbyPlaces } from "@/data/company";
import {
  MapPin,
  BedDouble,
  Bath,
  Car,
  Maximize,
  Calendar,
  Compass,
  Sofa,
  Building,
  School,
  Hospital,
  Train,
  CheckCircle,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string }>;
}

export async function generateStaticParams() {
  const buyIds = properties.map((p) => ({ id: p.id }));
  const rentIds = rentalProperties.map((p) => ({ id: p.id }));
  return [...buyIds, ...rentIds];
}

export default async function PropertyDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { mode } = await searchParams;
  const isRent = mode === "rent";

  const property =
    (isRent ? rentalProperties : properties).find((p) => p.id === id) ||
    properties.find((p) => p.id === id) ||
    rentalProperties.find((p) => p.id === id);

  if (!property) notFound();

  const agent = agents.find((a) => a.id === property.agentId) || agents[0];
  const similar = properties
    .filter((p) => p.id !== property.id && p.city === property.city)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: isRent ? "Rent" : "Buy", href: isRent ? "/rent" : "/buy" },
          { label: property.name },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        <div className="lg:col-span-2 space-y-8">
          <PropertyGallery images={property.images} title={property.name} />

          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {property.type}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mt-3">{property.name}</h1>
                <div className="flex items-center gap-2 text-gray-500 mt-2">
                  <MapPin className="w-4 h-4" />
                  <span>{property.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: BedDouble, label: "BHK", value: `${property.bhk} BHK` },
              { icon: Bath, label: "Bathrooms", value: property.bathrooms },
              { icon: Car, label: "Parking", value: property.parking },
              { icon: Maximize, label: "Area", value: `${property.area} sq.ft` },
              { icon: Calendar, label: "Built", value: property.yearBuilt },
              { icon: Building, label: "Floor", value: property.floor },
              { icon: Compass, label: "Facing", value: property.facing },
              { icon: Sofa, label: "Furnishing", value: property.furnishing },
            ].map((spec) => (
              <div key={spec.label} className="bg-gray-50 rounded-xl p-4 text-center">
                <spec.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="text-xs text-gray-500">{spec.label}</p>
                <p className="font-semibold text-gray-900 text-sm mt-1">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floor Plan */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Floor Plan</h2>
            <div className="bg-gray-100 rounded-2xl h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center text-gray-400">
                <Building className="w-12 h-12 mx-auto mb-2" />
                <p className="font-medium">Floor Plan Preview</p>
                <p className="text-sm">{property.bhk} BHK - {property.area} sq.ft</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
            <div className="bg-gray-100 rounded-2xl h-72 flex items-center justify-center border border-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10" />
              <div className="relative text-center text-gray-400">
                <MapPin className="w-12 h-12 mx-auto mb-2 text-primary" />
                <p className="font-medium text-gray-600">Google Maps</p>
                <p className="text-sm">{property.locality}, {property.city}</p>
              </div>
            </div>
          </div>

          {/* Nearby Places */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <School className="w-5 h-5 text-primary" /> Nearby Schools
              </h3>
              <ul className="space-y-2">
                {nearbyPlaces.schools.map((s) => (
                  <li key={s.name} className="flex justify-between text-sm text-gray-600">
                    <span>{s.name}</span>
                    <span className="text-gray-400">{s.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Hospital className="w-5 h-5 text-primary" /> Nearby Hospitals
              </h3>
              <ul className="space-y-2">
                {nearbyPlaces.hospitals.map((h) => (
                  <li key={h.name} className="flex justify-between text-sm text-gray-600">
                    <span>{h.name}</span>
                    <span className="text-gray-400">{h.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Train className="w-5 h-5 text-primary" /> Nearby Metro
              </h3>
              <ul className="space-y-2">
                {nearbyPlaces.metro.map((m) => (
                  <li key={m.name} className="flex justify-between text-sm text-gray-600">
                    <span>{m.name}</span>
                    <span className="text-gray-400">{m.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <ContactAgentCard agent={agent} />
        </div>
      </div>

      {/* Similar Properties */}
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
