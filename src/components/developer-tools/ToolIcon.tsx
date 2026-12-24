import React from "react";
import {
  Braces,
  CheckCircle2,
  Minimize2,
  FolderTree,
  Table2,
  FileJson,
  Database,
  Palette,
  Contrast,
  Layers,
  LayoutGrid,
  Square,
  FileCode2,
  ShieldCheck,
  FileSpreadsheet,
  Network,
  GitBranch,
  Terminal,
  CalendarClock,
  Clock,
  Regex,
  Hash,
  KeyRound,
  Sliders,
  Code2,
  FileCode,
  Sparkles,
} from "lucide-react";

export type DeveloperToolIconName =
  | "braces"
  | "check"
  | "minimize"
  | "tree"
  | "table"
  | "fileJson"
  | "database"
  | "palette"
  | "contrast"
  | "layers"
  | "layoutGrid"
  | "square"
  | "fileCode2"
  | "shieldCheck"
  | "spreadsheet"
  | "network"
  | "gitBranch"
  | "terminal"
  | "calendarClock"
  | "clock"
  | "regex"
  | "hash"
  | "keyRound"
  | "sliders"
  | "code2"
  | "fileCode"
  | "sparkles";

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
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "contrast":
      return <Contrast className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "layoutGrid":
      return <LayoutGrid className={className} aria-hidden="true" />;
    case "square":
      return <Square className={className} aria-hidden="true" />;
    case "fileCode2":
      return <FileCode2 className={className} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "spreadsheet":
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "gitBranch":
      return <GitBranch className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "calendarClock":
      return <CalendarClock className={className} aria-hidden="true" />;
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "regex":
      return <Regex className={className} aria-hidden="true" />;
    case "hash":
      return <Hash className={className} aria-hidden="true" />;
    case "keyRound":
      return <KeyRound className={className} aria-hidden="true" />;
    case "sliders":
      return <Sliders className={className} aria-hidden="true" />;
    case "code2":
      return <Code2 className={className} aria-hidden="true" />;
    case "fileCode":
      return <FileCode className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
