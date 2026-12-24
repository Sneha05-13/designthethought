import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("json-minifier");

export default function JsonMinifierPage() {
  return <DeveloperToolPageView slug="json-minifier" />;
}
