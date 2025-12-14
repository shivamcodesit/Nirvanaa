import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as dotenv from "dotenv";

dotenv.config();

if (!process.env.DATABASE_URL) {
  console.warn("⚠️  DATABASE_URL is missing in .env. Using mock connection string.");
  process.env.DATABASE_URL = "postgres://mock:mock@localhost:5432/mock_db";
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);
