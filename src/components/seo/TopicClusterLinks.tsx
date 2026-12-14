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
      className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="pb-5 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
            Topic Architecture
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
            {heading}
          </h2>
          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mt-1 max-w-2xl">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clusters.map((cluster) => (
            <div
              key={cluster.id}
              className="p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                Cluster
              </span>
              <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
                {cluster.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mb-4">
                {cluster.summary}
              </p>

              <div className="mb-3 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <Link
                  href={cluster.pillar.href}
                  className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] inline-flex items-center gap-1.5 transition-colors"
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
                        className="text-[#283D50]/90 dark:text-[#EAF2F8]/90 hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors truncate"
                      >
                        {item.title}
                      </Link>
                      <span className="text-[10px] font-mono uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] shrink-0">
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
