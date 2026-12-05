import { User } from "./entities/user.entity.js";

export interface CreateUserInput {
  firstname: string;
  lastname?: string | null;
  email: string;
  passwordHash: string;
}

export type SafeUser =  Omit<User, 'passwordHash'>;
