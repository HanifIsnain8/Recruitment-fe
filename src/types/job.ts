import { Application } from "./application";

export type JobType = "FULLTIME" | "PARTTIME" | "INTERNSHIP";

export type ExperienceLevel =
  | "FRESGRADUATE"
  | "LESS_THAN_1_YEAR"
  | "ONE_TO_THREE_YEARS"
  | "MORE_THAN_3_YEARS";

export type SalaryType = "NEGOTIABLE" | "RANGE";

export interface Job {
  jobId: string;
  title: string;
  description: string;
  responsibilities: string;
  benefits: string;
  startDate: string;
  endDate: string;
  jobType: JobType;
  salaryType: SalaryType;
  experienceLevel: ExperienceLevel;
  skills: string[];
  benefitsList: string[];
  department: {
    departmentId: string;
    departmentName: string;
  };
  position: {
    positionId: string;
    positionName: string;
  };
  applications?: Application[];
  totalApplicants?: number;
  status: string;
}