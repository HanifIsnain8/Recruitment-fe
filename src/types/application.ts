// export interface Application {
//   applicationId: string;
//   applicationDate: string;
//   status: string;
//   motivationUrl: string;
//   cvUrl: string;
//   portfolioUrl: string;
// }

export type ApplicationStatus =
  | "APPLIED"
  | "ACCEPTED"
  | "REJECTED"
  | "INTERVIEW";

export interface Application {
  applicationId: string;
  applicationDate: string;
  status: ApplicationStatus;
  motivationUrl?: string;
  cvUrl?: string;
  portfolioUrl?: string;
  user: {
    userId: string;
    username: string;
    email: string;
    profile: {
      fullName: string;
    };
  };
}
