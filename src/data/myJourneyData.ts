import { aiExperiences, AIExperience } from "./aiExperiences";

export type JourneyTrack = "Personal Journey" | "Tech Journey";

export type JourneyTheme =
  | "My Tech Journey"
  | "Projects"
  | "Learning Experiences"
  | "Challenges and Lessons"
  | "Personal Reflections";

export interface JourneyEntry {
  slug: string;
  title: string;
  subtitle: string;
  track: JourneyTrack;
  theme: JourneyTheme;
  date: string;
  readTime: string;
  sourceUrl: string;
  toolsUsed: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

const themeMap: Record<string, { track: JourneyTrack; theme: JourneyTheme }> = {
  "building-contentian": { track: "Tech Journey", theme: "Projects" },
  "my-ai-workflow": { track: "Tech Journey", theme: "My Tech Journey" },
  "ai-content-experiment": { track: "Personal Journey", theme: "Learning Experiences" },
  "lessons-building-with-ai": { track: "Personal Journey", theme: "Challenges and Lessons" },
};

function mapExperienceToJourney(exp: AIExperience): JourneyEntry {
  const mapped = themeMap[exp.slug] || {
    track: "Personal Journey" as const,
    theme: "Personal Reflections" as const,
  };

  return {
    slug: exp.slug,
    title: exp.title,
    subtitle: exp.description,
    track: mapped.track,
    theme: mapped.theme,
    date: exp.date,
    readTime: exp.readTime,
    sourceUrl: `/ai-hub/experiences/${exp.slug}`,
    toolsUsed: exp.content.toolsUsed,
    sections: [
      { heading: "Background & Starting Point", body: exp.content.introduction },
      { heading: "Why I Tried This", body: exp.content.whyITriedIt },
      { heading: "What I Built & Tested", body: exp.content.whatIBuiltTested },
      { heading: "What Actually Happened", body: exp.content.whatHappened },
      { heading: "What Worked Well", body: exp.content.whatWorked },
      { heading: "What Did Not Work", body: exp.content.whatDidnt },
      { heading: "Key Lessons Learned", body: exp.content.lessonsLearned },
      { heading: "What Comes Next", body: exp.content.whatsNext },
    ],
  };
}

export const journeyEntries: JourneyEntry[] = aiExperiences.map(mapExperienceToJourney);

export const journeyThemes: JourneyTheme[] = [
  "My Tech Journey",
  "Projects",
  "Learning Experiences",
  "Challenges and Lessons",
  "Personal Reflections",
];

export function getJourneyEntryBySlug(slug: string): JourneyEntry | undefined {
  return journeyEntries.find((entry) => entry.slug === slug);
}
