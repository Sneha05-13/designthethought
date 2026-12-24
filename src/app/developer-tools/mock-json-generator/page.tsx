import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("mock-json-generator");

export default function MockJsonGeneratorPage() {
  return <DeveloperToolPageView slug="mock-json-generator" />;
}
