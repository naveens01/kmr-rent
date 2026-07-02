import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import AgentCard from "@/components/cards/AgentCard";
import { StaggerGrid } from "@/components/ui/AnimatedSection";
import { agents } from "@/data/agents";

export const metadata = {
  title: "Our Agents | KMR Groups",
  description: "Connect with verified real estate agents across India. Expert guidance for your property journey.",
};

export default function AgentsPage() {
  return (
    <>
      <PageHeader
        title="Our Expert Agents"
        subtitle="Connect with 500+ verified agents who know their local markets inside out"
        backgroundImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Agents" }]} />

        <div className="flex flex-wrap gap-3 mb-8">
          {["All Agents", "Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Chennai"].map((filter, i) => (
            <button
              key={filter}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                i === 0
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-gray-100 text-gray-600 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </StaggerGrid>
      </div>
    </>
  );
}
