import "dotenv/config";
import * as schema from "../schema/schema.ts";

import { drizzle } from "drizzle-orm/node-postgres";
import { reset } from "drizzle-seed";

const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  await reset(db, schema);
}

main();
