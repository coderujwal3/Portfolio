import { useState } from "react";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { posts } from "../data/posts.js";
import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading.jsx";

export function meta() {
  const title = "Blog | Ujwal Singh";
  const description =
    "Read Ujwal Singh’s project case studies, practical technology lessons, and learning notes across AI, full-stack development, cybersecurity, and digital forensics.";

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: "https://ujwalsingh.tech/blog" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { tagName: "link", rel: "canonical", href: "https://ujwalsingh.tech/blog" },
  ];
}

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));

export default function BlogPage() {
  const categories = ["All", ...new Set(posts.map((post) => post.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const visiblePosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://ujwalsingh.tech/blog#blog",
    url: "https://ujwalsingh.tech/blog",
    name: "Ujwal Singh — Blog",
    description:
      "Project case studies, technology lessons, and learning notes from Ujwal Singh.",
    inLanguage: "en-IN",
    publisher: { "@id": "https://ujwalsingh.tech/#person" },
  };

  return (
    <section className="relative z-1 mx-auto w-[min(1120px,calc(100%-72px))] pt-18.5 pb-12.5 max-[1000px]:w-[min(100%-54px,900px)] max-[720px]:w-[calc(100%-36px)] max-[720px]:pt-13.5 max-[720px]:pb-8.75 max-[420px]:w-[calc(100%-28px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <SectionHeading
        index="05"
        eyebrow="NOTES & PROJECT STORIES"
        title="What I'm learning by building."
        description="Project case studies, practical technology notes, and lessons from experiments in AI, full-stack development, and security."
      />
      <div
        className="mb-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter articles by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`cursor-pointer rounded-[10px] border-0 px-3.25 py-2.25 text-[9px] font-bold transition ${
              activeCategory === category
                ? "bg-(--surface) text-(--text) shadow-(--shadow-soft)"
                : "bg-transparent text-(--muted) hover:text-(--text)"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 max-[1000px]:grid-cols-2 max-[720px]:grid-cols-1">
        {visiblePosts.map((post) => (
          <article key={post.slug} className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex h-full min-h-85 flex-col p-[20px_21px_16px] max-[720px]:min-h-0 shadow-(--shadow-soft) hover:shadow-(--shadow-out) rounded-xl border border-(--line)"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-dm-mono text-[8px] uppercase tracking-[0.08em] text-(--accent)">
                  {post.category}
                </span>
                {post.featured && (
                  <span className="rounded-full bg-[color-mix(in_srgb,var(--surface)_70%,var(--mint))] px-2 py-1 text-[7px] font-extrabold text-[color-mix(in_srgb,var(--mint)_70%,var(--text))]">
                    Featured
                  </span>
                )}
              </div>
              <h2 className="mb-3 mt-5 text-[20px] leading-tight tracking-[-0.04em]">
                <Link
                  className="transition-colors hover:text-(--accent)"
                  to={`/blog/${post.slug}`}
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mb-4 mt-0 text-[10px] leading-[1.85] text-(--muted)">
                {post.excerpt}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {post.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[color-mix(in_srgb,var(--surface)_78%,var(--text))] px-1.75 py-1.5 text-[7px] leading-none text-(--text) dark:bg-[color-mix(in_srgb,var(--surface)_79%,white)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4.5 flex items-center justify-between gap-2.25 border-t border-(--line) pt-3.25">
                <span className="flex items-center gap-1.5 text-[8px] text-(--muted)">
                  <CalendarDays size={12} />
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                </span>
                <span className="flex items-center gap-1.5 text-[8px] text-(--muted)">
                  <Clock3 size={12} /> {post.readingTime} min read
                </span>
              </div>
              <Link
                className="mt-3.25 inline-flex items-center gap-1.5 self-start text-[9px] font-extrabold text-(--accent)"
                to={`/blog/${post.slug}`}
              >
                Read article <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}
