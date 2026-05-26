export interface User {
  email: string;
  password: string;
  active: boolean;
  confirmationToken?: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
}
