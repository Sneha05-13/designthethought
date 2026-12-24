import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("csv-to-json");

export default function CsvToJsonPage() {
  return <DeveloperToolPageView slug="csv-to-json" />;
}
