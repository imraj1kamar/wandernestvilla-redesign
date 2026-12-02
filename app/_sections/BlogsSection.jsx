import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/ui/BlogCard";
import blogsData from "@/data/blogs.json";

export default function BlogsSection() {
  const posts = blogsData.items.slice(0, 3);

  return (
    <section id="blogs" className="container-page section-padding">
      <SectionHeader
        title={blogsData.heading}
        subtitle={blogsData.subtitle}
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {posts.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}