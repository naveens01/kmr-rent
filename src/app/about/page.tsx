import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import StatisticsCounter from "@/components/ui/StatisticsCounter";
import CTABanner from "@/components/ui/CTABanner";
import { AnimatedSection, StaggerGrid } from "@/components/ui/AnimatedSection";
import { teamMembers, timeline, stats } from "@/data/company";
import { Target, Eye, Heart } from "lucide-react";

export const metadata = {
  title: "About Us | KMR Groups",
  description: "Learn about KMR Groups, our story, vision, and team.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About KMR Groups"
        subtitle="Transforming how India finds, buys, and sells real estate"
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "About Us" }]} />
      </div>

      {/* Company Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Building India&apos;s Most Trusted Property Platform
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a simple idea, KMR Groups believes finding the right property should feel easy, transparent, and stress-free. Our team focuses on helping customers discover the right home with confidence and personal guidance.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, KMR Groups continues to support homebuyers and tenants with trusted listings, responsive service, and a customer-first approach built around long-term relationships.
              </p>
            </AnimatedSection>
            <AnimatedSection>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="KMR Groups Office"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Our Mission",
                text: "To make property discovery transparent, accessible, and delightful for every Indian homebuyer and investor.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To become India's most trusted PropTech platform, setting the standard for integrity and innovation in real estate.",
              },
              {
                icon: Target,
                title: "Our Values",
                text: "Transparency, customer-first approach, innovation, and unwavering commitment to verified, accurate listings.",
              },
            ].map((item) => (
              <AnimatedSection key={item.title}>
                <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 text-center h-full">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">KMR Groups by the Numbers</h2>
          </AnimatedSection>
          <StatisticsCounter stats={stats} />
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Meet Our Team</h2>
          </AnimatedSection>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group hover:shadow-lg transition-all">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-gold text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Company Timeline</h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20 hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.year}>
                  <div className={`flex flex-col md:flex-row items-center gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 inline-block">
                        <span className="text-gold font-bold text-lg">{item.year}</span>
                        <h3 className="font-semibold text-gray-900 text-lg mt-1">{item.title}</h3>
                        <p className="text-gray-500 text-sm mt-2">{item.description}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-white shadow-md shrink-0 hidden md:block" />
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Connect with KMR Groups"
        subtitle="Whether you're buying, selling, or investing, we're here to help you every step of the way."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
