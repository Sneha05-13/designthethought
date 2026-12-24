import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("json-formatter");

export default function JsonFormatterPage() {
  return <DeveloperToolPageView slug="json-formatter" />;
}
