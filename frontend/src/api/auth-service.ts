import { client } from "./client";
import type { User } from "../types/user";

interface LoginResponse {
  token: string;
  user: User;
}

function assertUser(data: unknown): User {
  if (!data || typeof data !== "object" || typeof (data as User)._id !== "string") {
    throw new Error("Unexpected response");
  }

  return data as User;
}

export async function register(name: string, email: string, password: string): Promise<User> {
  const { data } = await client.post("/auth/register", { name, email, password });

  return assertUser(data);
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await client.post("/auth/login", { email, password });

  if (!data || typeof data.token !== "string") {
    throw new Error("Unexpected response");
  }

  return { token: data.token, user: assertUser(data.user) };
}

export async function getCurrentUser(): Promise<User> {
  const { data } = await client.get("/auth/me");

  return assertUser(data);
}
