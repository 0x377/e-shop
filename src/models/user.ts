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
  active: boolean;
  email_verified_at: Date | null;
  password_changed_at: Date | null;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date | null;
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

export interface UserAccessToken {
  user_id: string;
  name: string;
  token: string;
  expires_at: Date;
  created_at: Date;
}

export interface UserAccessTokenFunction {
  createUserAccessToken(uat: UserAccessToken): Promise<void>;
  getUserAccessToken(userId: string): Promise<UserAccessToken>;
}

export interface Code {
  user_id: string;
  code: string;
  expires_at: Date;
  is_used: boolean | null;
  used_at: Date | null;
  created_at: Date;
}

export type CodeCreate = Pick<Code, "user_id" | "code" | "expires_at">;
export type CodeUpdate = Pick<Code, "is_used" | "used_at">;

export interface CodeFunction {
  createCode(cd: CodeCreate): Promise<void>;
  uodateCode(userId: string, code: string, cd: CodeUpdate): Promise<void>;
  getCode(userId: string, code: string): Promise<Code>;
}
