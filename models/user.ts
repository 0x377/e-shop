enum Role {
  ADMIN = "ADMIN",
  SELLER = "SELLER",
  BUYER = "BUYER",
}

export interface User {
  id: string;
  fullname: string;
  username: string;
  email: string;
  password: string;
  role: Role;
  email_verified_at: Date | null;
  is_active: boolean;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface PasswordResetTokens {
  id: string;
  user_id: string;
  token: string;
  expires_at: Date | null;
  is_used: boolean;
  used_at: Date | null;
  created_at: Date;
}
