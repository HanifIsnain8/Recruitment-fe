import { JobType } from "./job";

export interface Offer {
  offerId: string;
  applicationId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  salaryAmount: number;
  startDate: string;
  confirmDeadline: string;
  responseDate: string | null;
  application: {
    user: {
      email: string;
      profile: {
        fullName: string;
      };
    };
    job:{
      title: string;
      jobType: JobType;
      department: string;
      position: string;
    }
  };
}
