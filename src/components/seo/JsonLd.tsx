import React from "react";
import { toIsoDate } from "@/lib/seo";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

export function buildWebSiteSchema(siteUrl: string, siteName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        description,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en",
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        description,
        email: "outofcuriositymind@gmail.com",
        sameAs: ["https://medium.com/@learnwithme24"],
        logo: {
          "@type": "ImageObject",
          "@id": `${siteUrl}/#logo`,
          url: `${siteUrl}/icons/icon-512x512.png`,
          contentUrl: `${siteUrl}/icons/icon-512x512.png`,
          caption: siteName,
          width: 512,
          height: 512,
        },
        image: {
          "@id": `${siteUrl}/#logo`,
        },
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
  siteUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const fullUrl = item.url.startsWith("http")
        ? item.url
        : `${siteUrl}${item.url.startsWith("/") ? item.url : `/${item.url}`}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: fullUrl,
      };
    }),
  };
}

export function buildArticleSchema({
  title,
  description,
  url,
  publishedAt,
  modifiedAt,
  authorName,
  authorRole,
  category,
  siteName,
  siteUrl,
  imageUrl,
  isPersonAuthor = false,
}: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  modifiedAt?: string;
  authorName: string;
  authorRole?: string;
  category: string;
  siteName: string;
  siteUrl: string;
  imageUrl?: string;
  isPersonAuthor?: boolean;
}) {
  const isoPublished = toIsoDate(publishedAt);
  const isoModified = toIsoDate(modifiedAt || publishedAt, isoPublished);

  const isEditorialDesk = !isPersonAuthor || authorName === siteName;
  const authorSchema = isEditorialDesk
    ? {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
      }
    : {
        "@type": "Person",
        name: authorName,
        jobTitle: authorRole || "Author",
        url: `${siteUrl}/about`,
      };

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: title,
    description,
    image: imageUrl || `${siteUrl}/opengraph-image`,
    datePublished: isoPublished,
    dateModified: isoModified,
    articleSection: category,
    inLanguage: "en",
    author: authorSchema,
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/icons/icon-512x512.png`,
      },
    },
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
