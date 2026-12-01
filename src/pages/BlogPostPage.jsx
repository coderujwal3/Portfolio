import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ReactFlow, { Background, Controls, Handle, Position } from "reactflow";
import "reactflow/dist/style.css";
import { getPostBySlug, getRelatedPosts } from "../data/posts.js";
import NotFoundPage from "./NotFoundPage.jsx";
import NeoCard from "../components/ui/NeoCard.jsx";

function ArchitectureNode({ data }) {
  return (
    <div className="w-44 rounded-xl border border-(--line) bg-(--surface) px-4 py-3 text-left shadow-(--shadow-soft)">
      <div className="font-dm-mono text-[8px] uppercase tracking-[0.12em] text-(--accent)">
        {data.label}
      </div>
      <div className="mt-1.5 text-[9px] leading-[1.55] text-(--muted)">
        {data.detail}
      </div>
      <Handle type="target" position={Position.Top} className="!h-2 !w-2 !border-0 !bg-(--accent)" />
      <Handle type="source" position={Position.Bottom} className="!h-2 !w-2 !border-0 !bg-(--accent)" />
    </div>
  );
}

const architectureNodeTypes = { architecture: ArchitectureNode };

function ArchitectureFlow({ architecture, edges }) {
  const nodes = architecture.map((item) => ({
    id: item.id,
    type: "architecture",
    position: item.position,
    data: { label: item.label, detail: item.detail },
    sourcePosition: Position.Bottom,
    targetPosition: Position.Top,
    draggable: false,
    selectable: false,
  }));
  const flowEdges = edges.map((edge) => ({
    ...edge,
    type: "smoothstep",
    animated: false,
    style: { stroke: "var(--accent)", strokeWidth: 1.5 },
  }));

  return (
    <div className="h-[760px] overflow-hidden rounded-xl border border-(--line) bg-(--surface) max-[720px]:h-[650px]" aria-label="Interactive forensic-image evidence flowchart">
      <ReactFlow
        nodes={nodes}
        edges={flowEdges}
        nodeTypes={architectureNodeTypes}
        fitView
        fitViewOptions={{ padding: 0.14, minZoom: 0.4, maxZoom: 1 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag
        zoomOnScroll={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="var(--line)" gap={20} size={1} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}

export function meta({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return [
      { title: "Page Not Found | Ujwal Singh" },
      { name: "robots", content: "noindex, follow" },
    ];
  }

  const title = `${post.title} | Ujwal Singh`;
  const canonicalUrl = `https://ujwalsingh.tech/blog/${post.slug}`;

  return [
    { title },
    { name: "description", content: post.description },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:type", content: "article" },
    { property: "og:title", content: title },
    { property: "og:description", content: post.description },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: `https://ujwalsingh.tech${post.cover}` },
    { property: "og:image:alt", content: post.coverAlt },
    { property: "article:published_time", content: post.publishedAt },
    { property: "article:modified_time", content: post.updatedAt },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: post.description },
    { name: "twitter:image", content: `https://ujwalsingh.tech${post.cover}` },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
  ];
}

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) return <NotFoundPage />;

  const relatedPosts = getRelatedPosts(post);
  const canonicalUrl = `https://ujwalsingh.tech/blog/${post.slug}`;
  const articleGraph = [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ujwalsingh.tech/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://ujwalsingh.tech/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      headline: post.title,
      description: post.description,
      url: canonicalUrl,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { "@id": "https://ujwalsingh.tech/#person" },
      publisher: { "@id": "https://ujwalsingh.tech/#person" },
      image: `https://ujwalsingh.tech${post.cover}`,
      articleSection: post.category,
      keywords: post.tags.join(", "),
      inLanguage: "en-IN",
    },
  ];
  if (post.faq.length > 0) {
    articleGraph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: post.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return (
    <article className="relative z-1 mx-auto w-[min(1120px,calc(100%-72px))] pt-16 pb-12.5 max-[1000px]:w-[min(100%-54px,900px)] max-[720px]:w-[calc(100%-36px)] max-[720px]:pt-12 max-[420px]:w-[calc(100%-28px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": articleGraph,
          }),
        }}
      />
      <Link
        className="mb-6 inline-flex items-center gap-2 text-[9px] font-extrabold text-(--muted) transition-colors hover:text-(--accent)"
        to="/blog"
      >
        <ArrowLeft size={15} /> All articles
      </Link>

      <header className="mx-auto max-w-220">
        <p className="m-0 font-dm-mono text-[9px] font-medium uppercase tracking-[0.36em] text-(--accent)">
          {post.category}
        </p>
        <h1 className="mb-5 mt-4 max-w-210 text-[clamp(38px,6vw,64px)] leading-[1.08] tracking-wide">
          {post.title}
        </h1>
        <div className="mb-7 flex flex-wrap items-center gap-4 text-[9px] text-(--muted)">
          <span>By Ujwal Singh</span>
          <span className="flex items-center gap-1.5">
            <CalendarDays size={13} />
            <time dateTime={post.publishedAt}>Published {formatDate(post.publishedAt)}</time>
          </span>
          {post.updatedAt !== post.publishedAt && (
            <time dateTime={post.updatedAt}>Updated {formatDate(post.updatedAt)}</time>
          )}
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} /> {post.readingTime} min read
          </span>
        </div>
      </header>

      <NeoCard className="mx-auto max-w-220 p-[26px_30px] max-[720px]:p-5">
        <p className="m-0 text-[13px] leading-[1.95] text-(--text)">
          <strong>Summary:</strong> {post.summary}
        </p>
      </NeoCard>

      <div className="mx-auto mt-8 grid max-w-220 grid-cols-[minmax(0,1fr)_230px] gap-7 max-[900px]:grid-cols-1">
        <div>
          {post.classificationSystem && (
            <section className="mb-8" aria-labelledby="finding-classification">
              <h2 id="finding-classification" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Finding classification system
              </h2>
              <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
                {post.classificationSystem.map((item) => (
                  <NeoCard key={item.label} className="p-5">
                    <p className="mb-2 mt-0 font-dm-mono text-[9px] font-bold tracking-[0.12em] text-(--accent)">
                      {item.label}
                    </p>
                    <p className="mb-2 mt-0 text-[11px] font-semibold leading-[1.7] text-(--text)">
                      {item.meaning}
                    </p>
                    <p className="m-0 text-[10px] leading-[1.7] text-(--muted)">
                      Example: {item.example}
                    </p>
                  </NeoCard>
                ))}
              </div>
            </section>
          )}

          {post.architecture && (
            <section className="mb-8" aria-labelledby="evidence-architecture">
              <h2 id="evidence-architecture" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Evidence-first architecture
              </h2>
              <ArchitectureFlow
                architecture={post.architecture}
                edges={post.architectureEdges}
              />
              {post.architectureLayers && (
                <div className="mt-4 flex flex-col gap-3">
                  {post.architectureLayers.map((layer) => (
                    <NeoCard key={layer.title} className="p-5">
                      <h3 className="mb-2 mt-0 text-[13px]">{layer.title}</h3>
                      <p className="m-0 text-[11px] leading-[1.85] text-(--muted)">
                        {layer.text}
                      </p>
                    </NeoCard>
                  ))}
                </div>
              )}
            </section>
          )}

          {post.sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="mb-3 mt-0 text-[24px] tracking-[-0.04em]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-4 mt-0 text-[12px] leading-[1.95] text-(--muted)"
                >
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="my-4 ml-5 flex list-disc flex-col gap-2 text-[12px] leading-[1.8] text-(--muted)">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {post.codeExamples && (
            <section className="mb-8" aria-labelledby="practical-example">
              <h2 id="practical-example" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Practical investigation example
              </h2>
              <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
                {post.codeExamples.map((example) => (
                  <NeoCard key={example.title} className="min-w-0 p-5">
                    <h3 className="mb-3 mt-0 text-[13px]">{example.title}</h3>
                    <pre className="m-0 overflow-x-auto rounded-xl border border-(--line) bg-[color-mix(in_srgb,var(--surface)_82%,var(--text))] p-4 text-[9px] leading-[1.75] text-(--text)">
                      <code>{example.code}</code>
                    </pre>
                  </NeoCard>
                ))}
              </div>
            </section>
          )}

          {post.techStack && (
            <section className="mb-8" aria-labelledby="technology-stack">
              <h2 id="technology-stack" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Technology stack
              </h2>
              <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
                {post.techStack.map((technology) => (
                  <NeoCard key={technology.name} className="flex items-start gap-3 p-4">
                    <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-(--accent)" />
                    <div>
                      <h3 className="mb-1 mt-0 text-[12px]">{technology.name}</h3>
                      <p className="m-0 text-[9px] leading-[1.7] text-(--muted)">
                        {technology.role}
                      </p>
                    </div>
                  </NeoCard>
                ))}
              </div>
            </section>
          )}

          <section className="mb-8" aria-labelledby="key-takeaways">
            <h2 id="key-takeaways" className="mb-3 mt-0 text-[24px] tracking-[-0.04em]">
              Key takeaways
            </h2>
            <NeoCard className="p-5">
              <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[12px] leading-[1.8] text-(--muted)">
                {post.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </NeoCard>
          </section>

          {post.faq.length > 0 && (
            <section className="mb-8" aria-labelledby="article-faq">
              <h2 id="article-faq" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Frequently asked questions
              </h2>
              <div className="flex flex-col gap-3">
                {post.faq.map((item) => (
                  <NeoCard key={item.question} className="p-5">
                    <h3 className="mb-2 mt-0 text-[13px]">{item.question}</h3>
                    <p className="m-0 text-[11px] leading-[1.85] text-(--muted)">
                      {item.answer}
                    </p>
                  </NeoCard>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside aria-label="Article information">
          <NeoCard className="p-5">
            <p className="m-0 font-dm-mono text-[8px] uppercase tracking-[0.12em] text-(--accent)">
              Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[color-mix(in_srgb,var(--surface)_78%,var(--text))] px-2 py-1.5 text-[8px] text-(--text)"
                >
                  {tag}
                </span>
              ))}
            </div>
          </NeoCard>

          {post.projectLinks && (
            <section className="mb-8" aria-labelledby="project-links">
              <h2 id="project-links" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
                Explore LINKS
              </h2>
              <NeoCard className="flex flex-col gap-2 p-5">
                {post.projectLinks.map((link) => (
                  <a
                    key={link.url}
                    className="inline-flex items-center justify-between rounded-lg border border-(--line) px-3 py-2.5 text-[10px] font-bold text-(--text) transition-colors hover:text-(--accent)"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </NeoCard>
            </section>
          )}
        </aside>
      </div>

      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-5 max-w-220" aria-labelledby="related-posts">
          <h2 id="related-posts" className="mb-4 mt-0 text-[24px] tracking-[-0.04em]">
            Continue reading
          </h2>
          <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
            {relatedPosts.map((related) => (
              <Link key={related.slug} to={`/blog/${related.slug}`}>
                <NeoCard className="block h-full p-5 transition-transform hover:-translate-y-0.5">
                  <span className="text-[8px] uppercase tracking-[0.08em] text-(--accent)">
                    {related.category}
                  </span>
                  <h3 className="mb-2 mt-2 text-[14px] leading-[1.45]">{related.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold text-(--accent)">
                    Read article <ArrowUpRight size={14} />
                  </span>
                </NeoCard>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
