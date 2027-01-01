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
      className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="pb-5 mb-8 border-b border-slate-200/80 dark:border-slate-800">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-1">
            Topic Architecture
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {heading}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65] mt-1.5 max-w-2xl">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clusters.map((cluster) => (
            <div
              key={cluster.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-300 mb-2">
                Topic Cluster
              </span>
              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                {cluster.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-[1.65] mb-4">
                {cluster.summary}
              </p>

              <div className="mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <Link
                  href={cluster.pillar.href}
                  className="font-heading text-sm font-bold text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-blue-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Pillar: {cluster.pillar.title}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <ul className="space-y-2.5">
                {cluster.supporting
                  .filter((item) => item.href !== currentPath)
                  .map((item) => (
                    <li
                      key={item.href}
                      className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <Link
                        href={item.href}
                        className="text-slate-700 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors truncate"
                      >
                        {item.title}
                      </Link>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-300 shrink-0">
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
