import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("json-viewer");

export default function JsonViewerPage() {
  return <DeveloperToolPageView slug="json-viewer" />;
}
