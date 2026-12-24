import React from "react";
import {
  Braces,
  CheckCircle2,
  Minimize2,
  FolderTree,
  Table2,
  FileJson,
  Database,
} from "lucide-react";
import type { DeveloperToolIconName } from "@/data/developerTools";

interface ToolIconProps {
  name: DeveloperToolIconName;
  className?: string;
}

export default function ToolIcon({ name, className = "w-5 h-5" }: ToolIconProps) {
  switch (name) {
    case "braces":
      return <Braces className={className} aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "minimize":
      return <Minimize2 className={className} aria-hidden="true" />;
    case "tree":
      return <FolderTree className={className} aria-hidden="true" />;
    case "table":
      return <Table2 className={className} aria-hidden="true" />;
    case "fileJson":
      return <FileJson className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
  }
}
