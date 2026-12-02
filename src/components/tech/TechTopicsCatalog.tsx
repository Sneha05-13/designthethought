"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LearnSubject } from "@/data/learn/types";
import { EditorialArticle } from "@/data/editorialArticles";
import { renderInlineFormatting } from "@/components/learn/RichText";

interface TechTopicsCatalogProps {
  subjects: LearnSubject[];
  technicalEssays: EditorialArticle[];
}

const TOPIC_GROUPS = [
  { id: "all", label: "All Topics" },
  { id: "web-prog", label: "Web & Programming" },
  { id: "systems", label: "Cloud, Cyber & Systems" },
  { id: "ai-ml", label: "AI, ML & Data" },
  { id: "emerging", label: "Emerging Tech" },
] as const;

type GroupId = (typeof TOPIC_GROUPS)[number]["id"];

const SLUG_GROUP_MAP: Record<string, GroupId> = {
  "web-development": "web-prog",
  "programming-languages": "web-prog",
  "software-engineering": "web-prog",
  "cloud-computing": "systems",
  "cybersecurity": "systems",
  "dbms": "systems",
  "operating-systems": "systems",
  "computer-networks": "systems",
  "data-structures-algorithms": "systems",
  "artificial-intelligence": "ai-ml",
  "machine-learning": "ai-ml",
  "deep-learning": "ai-ml",
  "data-science": "ai-ml",
  "iot": "emerging",
  "blockchain": "emerging",
};

const SUBJECT_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  "web-development": {
    src: "/images/editorial/web-engineering.jpg",
    alt: "Minimalist laptop and wireframe sketchbooks on warm wood desk",
  },
  "programming-languages": {
    src: "/images/editorial/tech-workspace.jpg",
    alt: "Minimal programming workstation in quiet daylight",
  },
  "software-engineering": {
    src: "/images/editorial/hero-editorial.jpg",
    alt: "Editorial architectural notebook and desk tools",
  },
  "cloud-computing": {
    src: "/images/editorial/cloud-systems.jpg",
    alt: "High-performance cloud compute cluster racks",
  },
  "cybersecurity": {
    src: "/images/editorial/tech-workspace.jpg",
    alt: "Focused computer systems workspace",
  },
  "dbms": {
    src: "/images/editorial/cloud-systems.jpg",
    alt: "Database compute infrastructure racks",
  },
  "operating-systems": {
    src: "/images/editorial/emerging-tech.jpg",
    alt: "Low-level engineering laboratory machinery",
  },
  "computer-networks": {
    src: "/images/editorial/cloud-systems.jpg",
    alt: "Networked high-performance computing servers",
  },
  "data-structures-algorithms": {
    src: "/images/editorial/web-engineering.jpg",
    alt: "Clean workspace and architecture sketches",
  },
  "artificial-intelligence": {
    src: "/images/editorial/ai-editorial.jpg",
    alt: "Tactile warm paper sculpture illustrating machine intelligence",
  },
  "machine-learning": {
    src: "/images/editorial/ai-frontier.jpg",
    alt: "Deep neural network visual against dark canvas",
  },
  "deep-learning": {
    src: "/images/editorial/ai-frontier.jpg",
    alt: "Layered neural computing pattern",
  },
  "data-science": {
    src: "/images/editorial/ai-editorial.jpg",
    alt: "Structured layered paper forms representing data modeling",
  },
  "iot": {
    src: "/images/editorial/emerging-tech.jpg",
    alt: "Precision hardware instrumentation",
  },
  "blockchain": {
    src: "/images/editorial/emerging-tech.jpg",
    alt: "Distributed technology hardware visual",
  },
};

const DEFAULT_SUBJECT_IMAGE = {
  src: "/images/editorial/web-engineering.jpg",
  alt: "Editorial engineering workspace",
};

export default function TechTopicsCatalog({
  subjects,
  technicalEssays,
}: TechTopicsCatalogProps) {
  const [activeGroup, setActiveGroup] = useState<GroupId>("all");

  const coreTechSubjects = subjects.filter((s) => SLUG_GROUP_MAP[s.slug]);
  const filteredSubjects =
    activeGroup === "all"
      ? coreTechSubjects
      : coreTechSubjects.filter((s) => SLUG_GROUP_MAP[s.slug] === activeGroup);

  return (
    <div className="space-y-16">
      {/* Filter Pills */}
      <div>
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E7E3DB] dark:border-[#2B2924]">
          {TOPIC_GROUPS.map((group) => {
            const isActive = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`px-3.5 py-2 rounded-[4px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                    : "bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Multi-Chapter Technical Series Grid */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => {
            const img = SUBJECT_IMAGE_MAP[subject.slug] || DEFAULT_SUBJECT_IMAGE;
            return (
              <article
                key={subject.slug}
                className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] overflow-hidden hover:border-[#C87550] transition-colors flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/learn/${subject.slug}`}
                    className="block relative h-40 w-full bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                      <span className="text-[#C87550] font-semibold">{subject.kicker}</span>
                      <span>{subject.chapters.length} Chapters</span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                      <Link href={`/learn/${subject.slug}`}>
                        {subject.shortTitle}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-5 line-clamp-3">
                      {renderInlineFormatting(subject.tagline)}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      {subject.chapters.slice(0, 3).map((ch) => (
                        <li key={ch.slug} className="truncate">
                          <Link
                            href={`/learn/${subject.slug}/${ch.slug}`}
                            className="hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors"
                          >
                            {ch.chapterNumber}. {ch.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                    {subject.estimatedPace.split("•")[0].trim()}
                  </span>
                  <Link
                    href={`/learn/${subject.slug}`}
                    className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] inline-flex items-center gap-1"
                  >
                    <span>Read series</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Published Technical Articles & Deep Dives */}
      <div className="pt-10 border-t border-[#E7E3DB] dark:border-[#2B2924]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924]">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
              Emerging Technologies &amp; Architecture
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              Published Technical Essays
            </h2>
          </div>
          <Link
            href="/ai-tech"
            className="font-heading text-sm font-semibold text-[#5E5B54] dark:text-[#B5B1A8] hover:text-[#C87550] mt-2 sm:mt-0"
          >
            Browse archive &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicalEssays.map((article) => (
            <article
              key={article.slug}
              className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                  <span className="text-[#C87550] font-semibold">{article.category}</span> · {article.readTime}
                </p>
                <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                  {article.subtitle || article.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">{article.publishedDate}</span>
                <Link
                  href={`/articles/${article.slug}`}
                  className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                >
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
