import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("json-to-csv");

export default function JsonToCsvPage() {
  return <DeveloperToolPageView slug="json-to-csv" />;
}
