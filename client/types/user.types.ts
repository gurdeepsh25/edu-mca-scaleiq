export interface AddUserData {
  firstName: string;
  middleName?: string;
  lastName?: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "admin" | "user";
}

export interface AddUserErrors {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  role?: string;
  general?: string;
}
