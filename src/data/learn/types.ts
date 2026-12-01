/**
 * Types for the Design The Thought Educational Knowledge Library (/learn)
 */

export type SubjectDomain =
  | "Computer Science & Systems"
  | "Artificial Intelligence & Data"
  | "Software & Web Development"
  | "Applied Engineering & Careers";

export interface LearnComparisonTable {
  title: string;
  description?: string;
  headers: string[];
  rows: string[][];
}

export interface LearnExercise {
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  objective: string;
  steps: string[];
  solutionHints?: string;
}

export interface LearnFaq {
  question: string;
  answer: string;
}

export interface ChapterSection {
  heading: string;
  id: string;
  content: string[];
  codeSnippet?: {
    language: string;
    code: string;
    caption?: string;
  };
  diagram?: {
    title?: string;
    content: string;
    caption?: string;
  };
  table?: LearnComparisonTable;
  callout?: {
    type: "note" | "tip" | "warning" | "key-concept";
    title: string;
    text: string;
  };
  keyTakeaways?: string[];
}

export interface LearnChapter {
  slug: string;
  subjectSlug: string;
  chapterNumber: string; // e.g. "01", "02"
  title: string;
  subtitle: string;
  readTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  sections: ChapterSection[];
  relatedChapterSlugs?: string[];
}

export interface LearnSubject {
  slug: string;
  title: string;
  shortTitle: string;
  domain: SubjectDomain;
  tagline: string;
  description: string;
  kicker: string;
  accentColor: string;
  badge: "Primary Guide" | "Core Curriculum" | "Curriculum";
  estimatedPace: string;
  totalChapters: number;
  whatYouWillLearn: string[];
  prerequisites: string[];
  realWorldApplications: {
    domain: string;
    application: string;
  }[];
  chapters: LearnChapter[];
  comparisons?: LearnComparisonTable[];
  exercises?: LearnExercise[];
  faqs?: LearnFaq[];
  relatedArticleSlugs?: string[];
  externalReferences?: {
    title: string;
    url?: string;
    type: "Official Docs" | "Specification" | "Book" | "Tool";
  }[];
}
