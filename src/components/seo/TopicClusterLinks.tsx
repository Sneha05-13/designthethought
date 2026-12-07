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
      className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]"
    >
      <div className="pb-4 mb-8 border-b border-[#D7DFEC] dark:border-[#262F44]">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-1">
          Topic Architecture
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
          {heading}
        </h2>
        <p className="text-sm text-[#4C566E] dark:text-[#A9B3C9] leading-[1.65] mt-1 max-w-2xl">
          {subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clusters.map((cluster) => (
          <div
            key={cluster.id}
            className="p-6 rounded-[22px] bg-[#FFFFFF] dark:bg-[#171F30] border border-[#D4DCEB] dark:border-[#273149]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-1">
              Cluster
            </span>
            <h3 className="font-heading text-lg font-bold text-[#172033] dark:text-[#F5F6FA] mb-1.5">
              {cluster.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#4C566E] dark:text-[#A9B3C9] leading-[1.65] mb-4">
              {cluster.summary}
            </p>

            <div className="mb-3 pb-3 border-b border-[#DFE5F0] dark:border-[#273149]">
              <Link
                href={cluster.pillar.href}
                className="font-heading text-sm font-bold text-[#172033] dark:text-[#F5F6FA] hover:text-[#2B4EFF] inline-flex items-center gap-1.5 transition-colors"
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
                      className="text-[#172033]/90 dark:text-[#F5F6FA]/90 hover:text-[#2B4EFF] transition-colors truncate"
                    >
                      {item.title}
                    </Link>
                    <span className="text-[10px] font-mono uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2538] text-[#4C566E] dark:text-[#A9B3C9] shrink-0">
                      {item.section}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
