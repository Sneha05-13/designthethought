export * from "./types";
export * from "./allSubjects";

export const STANDALONE_CHAPTER_SUBJECTS = new Set([
  "web-development",
  "cloud-computing",
  "machine-learning",
]);

export function hasStandaloneChapterPages(subjectSlug: string): boolean {
  return STANDALONE_CHAPTER_SUBJECTS.has(subjectSlug);
}
export * from "./cloudComputing";
export * from "./machineLearning";
export * from "./webDevelopment";
export * from "./artificialIntelligence";
export * from "./deepLearning";
export * from "./cybersecurity";
export * from "./dbms";
export * from "./computerNetworks";
export * from "./operatingSystems";
export * from "./dataStructuresAlgorithms";
export * from "./softwareEngineering";
export * from "./programmingLanguages";
export * from "./dataScience";
export * from "./iot";
export * from "./blockchain";
export * from "./techCareers";
export * from "./digitalSkills";
export * from "./buildProjects";
