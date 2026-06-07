import type { Employment, Experience } from "./types";

export const employmentLabels: Record<Employment, string> = {
  fullTime: "Полный день",
  partTime: "Частичная занятость",
  remote: "Удаленно",
  hybrid: "Гибрид",
};

export const experienceLabels: Record<Experience, string> = {
  noExperience: "Без опыта",
  oneToThree: "1-3 года",
  threeToSix: "3-6 лет",
  sixPlus: "Более 6 лет",
};
