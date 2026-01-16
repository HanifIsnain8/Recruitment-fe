import { Department, Position } from "./department";

export interface Employee {
  employeeId: number;
  joinDate: string;
  employmentType: string;
  department: Department;
  position: Position;
}

export interface UserProfile {
  profileId: string;
  photoUrl: string;
  fullName: string;
  address: string;
  phoneNumber: string;
}

export interface User {
  userId: string;
  username: string;
  email: string;
  role: string;
  profile: UserProfile;
  employee?: Employee;
}
