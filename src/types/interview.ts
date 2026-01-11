export interface Interview {
  interviewId: string;
  interviewType: string;
  interviewStatus: string;
  meetingLink: string;
  notes: string | null;
  scheduledAt: string;
  application: {
    user: {
      email: string;
      profile: {
        fullName: string;
      };
    };
  };
}
