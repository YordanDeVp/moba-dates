import { drizzle } from "drizzle-orm/postgres/neon-http";
import { relations } from "./relations";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL no está configurada");
}

export const db = drizzle(process.env.DATABASE_URL, {
  relations,
});