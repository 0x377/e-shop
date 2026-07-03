import sqlite3 from "sqlite3";
import { open as sqliteOpen, Database as SQLiteDatabase } from "sqlite";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import { fileURLToPath } from "url";
import { Models } from "../models";
import { Category } from "../models/category";
import { Product } from "../models/product";
import {
  UserCreated,
  UserUpdated,
  UpCondationUser,
  User,
  Code,
  CodeCreate,
  CodeUpdate,
  UserAccessToken,
} from "../models/user";
import { Visit } from "../models/visit";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class Database implements Models {
  private db!: SQLiteDatabase;

  public async openDB(): Promise<void> {
    this.db = await sqliteOpen({
      filename: path.join(__dirname, "database.sqlite"),
      driver: sqlite3.Database,
    });

    await this.db.exec("PRAGMA foreign_keys = ON;");

    await this.db.migrate({
      migrationsPath: path.join(__dirname, "migrations"),
    });
  }

  public get connection(): SQLiteDatabase {
    return this.db;
  }

  public async closeDB(): Promise<void> {
    await this.db.close();
  }

  _id(): string {
    return uuidv4();
  }

  _date(date?: Date | string | number | null): string | null {
    if (!date) return null;
    const d = new Date(date);

    if (isNaN(d.getTime())) {
      throw new Error("Invalid date");
    }

    return d.toISOString().slice(0, 19).replace("T", " ");
  }

  // implement functions
  async createUser(user: UserCreated): Promise<void> {
    const id: string = this._id();
    await this.db.run(
      "INSERT INTO users (id, fullname, username, email, password, role, active, created_at) VALUE (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        id,
        user.fullname,
        user.username,
        user.email,
        user.password,
        user.role,
        user.active,
        this._date(Date.now()),
      ],
    );
  }

  updateUser(updata: UserUpdated, con: UpCondationUser): Promise<void> {
    throw new Error("Method not implemented.");
  }

  getUserById(id: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }

  getUserByUsername(username: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }

  getUserByEmail(email: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }

  getAllUsers(): Promise<User[]> {
    throw new Error("Method not implemented.");
  }

  createUserAccessToken(uat: UserAccessToken): Promise<void> {
    throw new Error("Method not implemented.");
  }

  getUserAccessToken(userId: string): Promise<UserAccessToken> {
    throw new Error("Method not implemented.");
  }

  createCode(cd: CodeCreate): Promise<void> {
    throw new Error("Method not implemented.");
  }

  uodateCode(userId: string, code: string, cd: CodeUpdate): Promise<void> {
    throw new Error("Method not implemented.");
  }

  getCode(userId: string, code: string): Promise<Code> {
    throw new Error("Method not implemented.");
  }

  createCategory(category: Category): void {
    throw new Error("Method not implemented.");
  }

  createProduct(product: Product): void {
    throw new Error("Method not implemented.");
  }

  createVisit(visit: Visit): void {
    throw new Error("Method not implemented.");
  }
}
