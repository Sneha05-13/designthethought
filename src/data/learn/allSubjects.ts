import { LearnSubject } from "./types";
import { webDevelopmentSubject } from "./webDevelopment";
import { machineLearningSubject } from "./machineLearning";
import { cloudComputingSubject } from "./cloudComputing";
import { artificialIntelligenceSubject } from "./artificialIntelligence";
import { deepLearningSubject } from "./deepLearning";
import { cybersecuritySubject } from "./cybersecurity";
import { dbmsSubject } from "./dbms";
import { computerNetworksSubject } from "./computerNetworks";
import { operatingSystemsSubject } from "./operatingSystems";
import { dataStructuresAlgorithmsSubject } from "./dataStructuresAlgorithms";
import { softwareEngineeringSubject } from "./softwareEngineering";
import { programmingLanguagesSubject } from "./programmingLanguages";
import { dataScienceSubject } from "./dataScience";
import { iotSubject } from "./iot";
import { blockchainSubject } from "./blockchain";
import { techCareersSubject } from "./techCareers";
import { digitalSkillsSubject } from "./digitalSkills";
import { buildProjectsSubject } from "./buildProjects";

export const allSubjects: LearnSubject[] = [
  webDevelopmentSubject,
  machineLearningSubject,
  cloudComputingSubject,
  artificialIntelligenceSubject,
  deepLearningSubject,
  cybersecuritySubject,
  dbmsSubject,
  computerNetworksSubject,
  operatingSystemsSubject,
  dataStructuresAlgorithmsSubject,
  softwareEngineeringSubject,
  programmingLanguagesSubject,
  dataScienceSubject,
  iotSubject,
  blockchainSubject,
  techCareersSubject,
  digitalSkillsSubject,
  buildProjectsSubject,
];

export function getAllSubjects(): LearnSubject[] {
  return allSubjects;
}

export function getSubjectBySlug(slug: string): LearnSubject | undefined {
  return allSubjects.find((s) => s.slug === slug);
}

export function getChapterBySlug(subjectSlug: string, chapterSlug: string) {
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject) return undefined;
  return subject.chapters.find((c) => c.slug === chapterSlug);
}

export function getSubjectsByDomain(domain: string): LearnSubject[] {
  return allSubjects.filter((s) => s.domain === domain);
}

export function getPrimarySubjects(): LearnSubject[] {
  return allSubjects.filter((s) => s.badge === "Primary Guide");
}
