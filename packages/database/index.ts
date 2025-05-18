import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

export const DrizzleDB = drizzle(process.env.DATABASE_URL!);
