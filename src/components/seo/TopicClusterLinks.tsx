import React from "react";
import Link from "next/link";
import { TopicCluster, topicClusters, getRelatedClusterForPath } from "@/data/topicClusters";

interface TopicClusterLinksProps {
  currentPath?: string;
  clusterIds?: string[];
  heading?: string;
  subheading?: string;
}

export default function TopicClusterLinks({
  currentPath,
  clusterIds,
  heading = "Connected Reading & Topic Clusters",
  subheading = "Explore foundational primers in AI Hub alongside deeper engineering guides in Tech Articles.",
}: TopicClusterLinksProps) {
  let clusters: TopicCluster[];
  if (clusterIds && clusterIds.length > 0) {
    clusters = topicClusters.filter((c) => clusterIds.includes(c.id));
  } else if (currentPath) {
    clusters = getRelatedClusterForPath(currentPath);
  } else {
    clusters = topicClusters;
  }

  return (
    <section
      aria-label="Topic clusters and related guides"
      className="py-12 border-t border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-4 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924]">
          <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
            Topic Architecture
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
            {heading}
          </h2>
          <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mt-1 max-w-2xl">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clusters.map((cluster) => (
            <div
              key={cluster.id}
              className="p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]"
            >
              <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                Cluster
              </span>
              <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] mb-1.5">
                {cluster.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4">
                {cluster.summary}
              </p>

              <div className="mb-3 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <Link
                  href={cluster.pillar.href}
                  className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] inline-flex items-center gap-1.5"
                >
                  <span>Pillar: {cluster.pillar.title}</span>
                  <span>&rarr;</span>
                </Link>
              </div>

              <ul className="space-y-2">
                {cluster.supporting
                  .filter((item) => item.href !== currentPath)
                  .map((item) => (
                    <li
                      key={item.href}
                      className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <Link
                        href={item.href}
                        className="text-[#252522]/90 dark:text-[#F2EFE9]/90 hover:text-[#C87550] transition-colors truncate"
                      >
                        {item.title}
                      </Link>
                      <span className="text-[10px] font-heading font-semibold uppercase tracking-[0.06em] px-2 py-0.5 bg-[#EEEAE2] dark:bg-[#24221E] text-[#5E5B54] dark:text-[#B5B1A8] shrink-0">
                        {item.section}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
