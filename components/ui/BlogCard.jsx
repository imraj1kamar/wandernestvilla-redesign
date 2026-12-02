import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";

export default function BlogCard({ blog }) {
  return (
    <article className="bg-white rounded-3xl border border-sand/90 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Padded Rounded Cover Image */}
      <div className="p-3.5 pb-0">
        <Link
          href={`/blogs/${blog.slug}`}
          className="relative block h-52 sm:h-56 rounded-2xl overflow-hidden bg-sand group"
        >
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {blog.category && (
            <span className="badge-overlay absolute top-3 left-3">
              {blog.category}
            </span>
          )}
        </Link>
      </div>

      {/* Card Body */}
      <div className="p-5 pt-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Date & Read Time Meta */}
          <div className="flex items-center gap-2 text-xs text-olive mb-2">
            <span>{blog.date}</span>
            {blog.readTime && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-olive" />
                  {blog.readTime}
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <Link href={`/blogs/${blog.slug}`}>
            <h3 className="font-serif text-xl text-charcoal hover:text-forest transition-colors leading-snug line-clamp-2">
              {blog.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="text-xs sm:text-sm text-olive mt-2.5 leading-relaxed line-clamp-3">
            {blog.excerpt}
          </p>
        </div>

        {/* Footer: Author & Read Link */}
        <div className="mt-5 pt-3.5 border-t border-sand/80 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-charcoal/80">
            By {blog.author}
          </span>

          <Link
            href={`/blogs/${blog.slug}`}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest hover:text-ochre-dark transition-colors"
          >
            <span>Read Story</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}