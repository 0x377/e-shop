enum Role {
  ADMIN = "ADMIN",
  SELLER = "SELLER",
  BUYER = "BUYER",
}

enum DevType {
  WEB = "WEB",
  IOS = "IOS",
  ANDROID = "ANDROID",
  DESKTOP = "DESKTOP",
}

export interface User {
  id: string;
  fullname: string;
  username: string;
  email: string;
  password: string;
  role: Role;
  email_verified_at: Date | null;
  active: boolean;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export type UserCreated = Pick<
  User,
  "fullname" | "username" | "email" | "password" | "role" | "active"
>;
export type UserUpdated = Pick<
  User,
  "fullname" | "password" | "email_verified_at" | "active" | "last_login_at"
>;
export type UpCondationUser = Pick<User, "id" | "username" | "email">;
export type UserLogin = Pick<User, "email" | "password">;
export type UserRegister = Pick<
  User,
  "fullname" | "username" | "email" | "password" | "role"
>;

export interface UserFunction {
  createUser(user: UserCreated): Promise<void>;
  updateUser(updata: UserUpdated, con: UpCondationUser): Promise<void>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
}

export interface PasswordResetToken {
  id: string;
  user_id: string;
  token: string;
  expires_at: Date | null;
  is_used: boolean;
  used_at: Date | null;
  created_at: Date;
}

export interface PasswordResetTokenFunction {
  createPasswordResetToken(prt: PasswordResetToken): void;
}

export interface UserAccessToken {
  id: string;
  user_id: string;
  name: string;
  token: string;
  abilities: JSON;
  last_used_at: Date;
  expires_at: Date;
  device_id: string;
  device_name: string;
  device_type: DevType;
  is_revoked: boolean;
  revoked_at: Date;
  created_at: Date;
  updated_at: Date;
}

export interface UserAccessTokenFunction {
  createUserAccessToken(uat: UserAccessToken): void;
  updateUserAccessToken(uat: UserAccessToken): void;
}
