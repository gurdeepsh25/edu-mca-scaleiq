export interface SignInData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignInErrors {
  email?: string;
  password?: string;
  general?: string;
}
