export type Experience =
  | "noExperience"
  | "oneToThree"
  | "threeToSix"
  | "sixPlus";

export type Employment = "fullTime" | "partTime" | "remote" | "hybrid";

export type Vacancy = {
  id: string;
  title: string;
  companyName: string;
  city: string;
  salaryFrom?: number;
  salaryTo?: number;
  experience: Experience;
  employment: Employment;
  skills: string[];
  description: string;
  publishedAt: string;
};
