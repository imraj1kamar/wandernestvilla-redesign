import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, ArrowRight, Compass } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BlogCard from "@/components/ui/BlogCard";
import SectionHeader from "@/components/ui/SectionHeader";
import blogsData from "@/data/blogs.json";
import villasData from "@/data/villas.json";

export function generateStaticParams() {
  return blogsData.items.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogsData.items.find((item) => item.slug === slug);

  if (!blog) {
    return {
      title: "Blog Not Found | WanderneStays",
    };
    }

    return {
      title: blog.title,
      description: blog.excerpt,
      openGraph: {
        title: blog.title,
        description: blog.excerpt,
        type: "article",
        images: [{ url: blog.image, alt: blog.title }],
      },
    };
  }

  export default function BlogDetailPage({ params }) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-cream" />}>
        <BlogDetailContent params={params} />
      </Suspense>
    );
  }

  async function BlogDetailContent({ params }) {
    const { slug } = await params;
    const blog = blogsData.items.find((item) => item.slug === slug);

    if (!blog) {
      notFound();
    }

    // Agar JSON mein sections nahi hain toh clean editorial fallback paragraphs use honge
    const articleSections = blog.sections || [
      {
        id: "overview",
        eyebrow: "THE ESCAPE",
        heading: "Why This Getaway Belongs on Your Weekend List",
        body: `${blog.excerpt} Just a short drive from Mumbai and Pune via the Expressway, Lonavala and Khandala come alive with misty ridge trails, lush valley views, and quiet private estates designed for unhurried stays.`,
      },
      {
        id: "itinerary-highlights",
        eyebrow: "CURATED PACE",
        heading: "Morning Mist Walks & Private Pool Afternoons",
        body: "Start your mornings early along quiet Sahyadri viewpoints before weekend crowds arrive, then return to your private villa for freshly prepared local meals, warm masala chai on the verandah, and sunset views over the valley.",
      },
    ];

    const featuredVillas = villasData.villas
      .filter((v) =>
        blog.recommendedVillaSlugs?.length
          ? blog.recommendedVillaSlugs.includes(v.slug)
          : v.isBestSeller
      )
      .slice(0, 2);

    const moreStories = blogsData.items
      .filter((item) => item.slug !== blog.slug)
      .slice(0, 2);

    return (
      <article className="bg-cream text-charcoal pb-20">
        {/* 1. Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Travel Journal", href: "/#blogs" },
            { label: blog.category },
          ]}
        />

        {/* 2. Article Header */}
        <header className="container-page pt-2 pb-8">
          <span className="eyebrow-label">{blog.category}</span>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal leading-[1.15] mt-3">
            {blog.title}
          </h1>

          <p className="text-base sm:text-lg text-olive mt-4 leading-relaxed">
            {blog.excerpt}
          </p>

          {/* Author & Date Meta Bar */}
          <div className="mt-6 pt-5 border-t border-sand flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-olive">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-sand flex items-center justify-center font-serif font-bold text-charcoal text-sm">
                  {blog.author?.charAt(0) || "W"}
                </div>
                <span className="font-semibold text-charcoal">{blog.author}</span>
              </div>

              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-charcoal" />
                {blog.date}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-charcoal" />
                {blog.readTime}
              </span>
            </div>

            <Link
              href="/#blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-charcoal hover:text-forest transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
            </Link>
          </div>
        </header>

        {/* 3. Hero Cover Image */}
        <div className="container-page mb-12">
          <div className="relative h-[280px] sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden border border-sand bg-sand">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="badge-overlay absolute bottom-4 left-4">
              <Compass className="w-3.5 h-3.5 text-ochre" />
              <span>Lonavala & Khandala • Maharashtra</span>
            </div>
          </div>
        </div>

        {/* 4. Main Content + Sticky Villa CTA Sidebar */}
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Content (8 cols) */}
          <div className="lg:col-span-8 space-y-9">
            {articleSections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-3">
                {sec.eyebrow && (
                  <span className="eyebrow-label block">{sec.eyebrow}</span>
                )}
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                  {sec.body}
                </p>
                {sec.tip && (
                  <div className="rounded-2xl bg-sand/65 border border-sand px-5 py-4 text-xs sm:text-sm text-charcoal leading-relaxed">
                    {sec.tip}
                  </div>
                )}
              </section>
            ))}

            {/* Featured Stays Horizontal Cards */}
            {featuredVillas.length > 0 && (
              <div className="pt-8 border-t border-sand">
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  Handpicked Stays Near This Route
                </h3>
                <p className="text-xs sm:text-sm text-olive mt-1 mb-5">
                  Private pool villas & boutique stays curated for your weekend escape
                </p>

                <div className="space-y-4">
                  {featuredVillas.map((villa) => (
                    <Link
                      key={villa.id}
                      href={`/villas/${villa.slug}`}
                      className="group flex flex-col sm:flex-row rounded-xl bg-white border border-sand overflow-hidden hover:border-charcoal transition-colors"
                    >
                      <div className="relative sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden bg-sand">
                        <Image
                          src={villa.image}
                          alt={villa.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 176px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-lg sm:text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                              {villa.title}
                            </h4>
                            <span className="text-xs font-semibold text-charcoal shrink-0">
                              ₹{villa.pricePerNight.toLocaleString("en-IN")}{" "}
                              <span className="font-normal text-olive">/ night</span>
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-olive mt-1">
                            {villa.specsLine}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-sand/70 flex items-center justify-between text-xs">
                          <span className="text-olive">
                            {villa.drivePuneHrs} hrs from Pune • {villa.driveMumbaiHrs} hrs from Mumbai
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.06em] text-forest">
                            Discover Stay <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Booking Card (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl bg-charcoal text-cream p-6">
              <span className="eyebrow-label">SAHYADRI ESCAPES</span>
              <h3 className="font-serif text-2xl font-bold text-white mt-2">
                Plan Your Weekend Villa Stay
              </h3>
              <p className="text-xs text-white/80 mt-2 leading-relaxed">
                Explore verified private pool villas in Lonavala & Khandala with in-house cooks and 24/7 caretaker support.
              </p>
              <Link href="/villas" className="btn-primary w-full mt-5 justify-center">
                EXPLORE VILLAS
              </Link>
            </div>
          </aside>
        </div>

        {/* 5. More From Our Travel Journal */}
        {moreStories.length > 0 && (
          <section className="container-page mt-20 pt-12 border-t border-sand">
            <SectionHeader title="More from Our Travel Journal" align="left" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {moreStories.map((story) => (
                <BlogCard key={story.id} blog={story} />
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }
