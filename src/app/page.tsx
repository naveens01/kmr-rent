import HeroSection from "@/components/home/HeroSection";
import PropertyCard from "@/components/cards/PropertyCard";
import CityCard from "@/components/cards/CityCard";
import CategoryCard from "@/components/cards/CategoryCard";
import FeatureCard from "@/components/cards/FeatureCard";
import TestimonialCard from "@/components/cards/TestimonialCard";
import BlogCard from "@/components/cards/BlogCard";
import CTABanner from "@/components/ui/CTABanner";
import { AnimatedSection, StaggerGrid } from "@/components/ui/AnimatedSection";
import { properties } from "@/data/properties";
import { cities, categories } from "@/data/cities";
import { features } from "@/data/company";
import { testimonials, blogPosts } from "@/data/blog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);
  const apartments = properties.filter((p) => p.type === "Apartment").slice(0, 4);
  const villas = properties.filter((p) => p.type === "Villa").slice(0, 4);

  return (
    <>
      <HeroSection />

      {/* Featured Properties */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Handpicked for You</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Featured Properties</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Explore our curated selection of premium properties across India&apos;s top cities.
            </p>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} hidePrice />
            ))}
          </StaggerGrid>
          <AnimatedSection className="text-center mt-10">
            <Link
              href="/buy"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all"
            >
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Property Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Browse By Type</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Property Categories</h2>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.name} {...cat} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Top Cities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Explore India</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Top Cities in India</h2>
            <p className="text-gray-500 mt-3">Find properties in India&apos;s most sought-after destinations.</p>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {cities.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Premium Apartments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-12">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Luxury Living</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Premium Apartments</h2>
            </div>
            <Link href="/buy" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {apartments.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Villas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-12">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Exclusive Homes</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Luxury Villas</h2>
            </div>
            <Link href="/buy" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {villas.length > 0 ? (
              villas.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            ) : (
              properties.filter((p) => p.type === "Villa").slice(0, 4).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            )}
          </StaggerGrid>
        </div>
      </section>

      {/* Commercial Properties */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-12">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Business Spaces</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Commercial Properties</h2>
            </div>
            <Link href="/buy" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.slice(0, 4).map((property) => (
              <PropertyCard key={`commercial-${property.id}`} property={{ ...property, type: "Commercial Office", name: `${property.name} - Office Space` }} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Why KMR Groups</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Why Choose Us</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              We make finding your dream home simple, transparent, and stress-free.
            </p>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Happy Customers</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">What Our Clients Say</h2>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-12">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Insights</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Latest from Our Blog</h2>
            </div>
            <Link href="/blog" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
