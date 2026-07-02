import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProjectCard from "@/components/cards/ProjectCard";
import Pagination from "@/components/ui/Pagination";
import { StaggerGrid } from "@/components/ui/AnimatedSection";
import { projects } from "@/data/projects";

export const metadata = {
  title: "New Projects | KMR Groups",
  description: "Explore new residential and commercial projects from India's top builders. RERA verified listings.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="New Projects"
        subtitle="Discover upcoming and ready-to-move projects from India's leading builders"
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "New Projects" }]} />

        <div className="flex flex-wrap gap-3 mb-8">
          {["All Projects", "New Launch", "Under Construction", "Ready to Move", "Pre-Launch"].map((filter, i) => (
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
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </StaggerGrid>

        <Pagination currentPage={1} totalPages={2} />
      </div>
    </>
  );
}
