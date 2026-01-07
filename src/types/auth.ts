interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  status: string;
  message: string;
  access_token: string;
  data: {
    userId: string;
    username: string;
    email: string;
    role: "ADMIN" | "APPLICANT";
    profile: {
      profileId: string;
      photoUrl: string;
      fullName: string;
      address: string;
      phoneNumber: string;
    };
  };
}