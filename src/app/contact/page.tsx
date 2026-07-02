import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactForm from "@/components/contact/ContactForm";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { faqs } from "@/data/blog";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | KMR Groups",
  description: "Get in touch with KMR Groups for direct property assistance.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team."
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Contact" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
          <ContactForm />

          <div className="space-y-8">
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Office Address",
                    content: "Coimbatore, Tamil Nadu",
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "6380555564",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "thekmrgroups@gmail.com",
                  },
                  {
                    icon: Clock,
                    title: "Working Hours",
                    content: "Mon - Sat: 9:00 AM - 7:00 PM",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="bg-gray-100 rounded-2xl h-64 flex items-center justify-center border border-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10" />
                <div className="relative text-center text-gray-400">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-primary" />
                  <p className="font-medium text-gray-600">Google Maps</p>
                  <p className="text-sm">Coimbatore, Tamil Nadu</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        <section className="mt-20">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-2">Quick answers to common questions</p>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>
        </section>
      </div>
    </>
  );
}
