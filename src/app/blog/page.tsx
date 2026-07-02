import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BlogCard from "@/components/cards/BlogCard";
import Pagination from "@/components/ui/Pagination";
import { StaggerGrid } from "@/components/ui/AnimatedSection";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "Blog | KMR Groups",
  description: "Real estate insights, market trends, investment tips, and home buying guides for the Indian market.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Real Estate Insights"
        subtitle="Expert advice, market trends, and guides for Indian homebuyers and investors"
        backgroundImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Blog" }]} />

        <div className="flex flex-wrap gap-3 mb-8">
          {["All", "Investment", "Legal", "Finance", "Lifestyle", "Technology", "Commercial"].map((cat, i) => (
            <button
              key={cat}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                i === 0
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-gray-100 text-gray-600 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </StaggerGrid>

        <Pagination currentPage={1} totalPages={2} />
      </div>
    </>
  );
}
