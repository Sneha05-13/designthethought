import React from "react";
import type { Metadata } from "next";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";

export const metadata: Metadata = buildDeveloperToolMetadata("json-validator");

export default function JsonValidatorPage() {
  return <DeveloperToolPageView slug="json-validator" />;
}
