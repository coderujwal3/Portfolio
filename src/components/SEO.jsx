import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPostBySlug } from '../data/posts.js';

const SITE_URL = 'https://ujwalsingh.tech';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const pageMetadata = {
  '/': {
    title: 'Ujwal Singh | AI/ML, Full-Stack Developer & Cybersecurity',
    description:
      'Ujwal Singh is an AI/ML engineering student and developer in India, exploring full-stack development, cybersecurity, and digital forensics.',
  },
  '/about': {
    title: 'About Ujwal Singh | AI/ML Engineering Student & Developer',
    description:
      'Learn about Ujwal Singh’s AI/ML engineering studies, technical journey, and approach to building useful, secure software.',
  },
  '/skills': {
    title: 'Technical Skills | Ujwal Singh',
    description:
      'Explore Ujwal Singh’s technical toolkit across React, Node.js, Python, machine learning, databases, cybersecurity, Linux, and digital forensics.',
  },
  '/experience': {
    title: 'Experience & Credentials | Ujwal Singh',
    description:
      'Review Ujwal Singh’s internships, cybersecurity and full-stack training, professional learning, and verified credentials.',
  },
  '/projects': {
    title: 'Engineering Projects | Ujwal Singh',
    description:
      'Explore Ujwal Singh’s engineering projects in AI, cybersecurity, digital forensics, Python tooling, full-stack development, and open source.',
  },
  '/blog': {
    title: 'Blog | Ujwal Singh',
    description:
      'Read Ujwal Singh’s project case studies, practical technology lessons, and learning notes across AI, full-stack development, cybersecurity, and digital forensics.',
  },
  '/contact': {
    title: 'Contact Ujwal Singh | Collaboration & Opportunities',
    description:
      'Contact Ujwal Singh about engineering opportunities, software projects, AI and machine learning, cybersecurity, or open-source collaboration.',
  },
};

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}`;
    const blogMatch = normalizedPath.match(/^\/blog\/([^/]+)$/);
    const post = blogMatch ? getPostBySlug(blogMatch[1]) : null;
    const page = pageMetadata[normalizedPath];
    const isNotFound = !page && !post;
    const canonicalUrl =
      normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
    const title = post?.title
      ? `${post.title} | Ujwal Singh`
      : page?.title || 'Page Not Found | Ujwal Singh';
    const description =
      post?.description ||
      page?.description ||
      'The requested page could not be found on Ujwal Singh’s portfolio.';

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      isNotFound ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    );
    upsertMeta(
      'name',
      'googlebot',
      isNotFound ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    );
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', post ? 'article' : 'website');
    if (post?.cover) {
      upsertMeta('property', 'og:image', `${SITE_URL}${post.cover}`);
      upsertMeta('property', 'og:image:alt', post.coverAlt);
    }
    if (post) {
      upsertMeta('property', 'article:published_time', post.publishedAt);
      upsertMeta('property', 'article:modified_time', post.updatedAt);
    }
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);

    const existingSchema = document.getElementById('page-structured-data');
    if (isNotFound) {
      existingSchema?.remove();
      return;
    }

    let schema;
    if (post) {
      const graph = [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog',
              item: `${SITE_URL}/blog`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: post.title,
          description: post.description,
          url: canonicalUrl,
          mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
          image: `${SITE_URL}${post.cover}`,
          articleSection: post.category,
          keywords: post.tags.join(', '),
          inLanguage: 'en-IN',
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          inLanguage: 'en-IN',
        },
      ];

      if (post.faq.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: post.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        });
      }

      schema = {
        '@context': 'https://schema.org',
        '@graph': graph,
      };
    } else {
      schema = {
        '@context': 'https://schema.org',
        '@type': normalizedPath === '/blog' ? 'Blog' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        inLanguage: 'en-IN',
      };
    }

    const script =
      existingSchema || document.createElement('script');
    script.id = 'page-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    if (!existingSchema) document.head.appendChild(script);
  }, [pathname]);

  return null;
}
