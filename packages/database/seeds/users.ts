import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { faker } from "@faker-js/faker";
import { genSaltSync, hashSync } from "bcrypt";

import { UsersTable } from "../schema/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

export default async function UsersSeed() {
  const user = {
    first_name: "Nikita",
    last_name: "Dev",
    email: "user@mail.ru",
  };

  const uniqueFN = faker.helpers.uniqueArray(faker.person.firstName, 100);
  const uniqueLN = faker.helpers.uniqueArray(faker.person.lastName, 100);
  const uniqueEmail = faker.helpers.uniqueArray(faker.internet.email, 100);

  await db.insert(UsersTable).values(user);

  for (let i = 0; i < 100; i++) {
    await db.insert(UsersTable).values({
      first_name: uniqueFN[i],
      last_name: uniqueLN[i],
      email: uniqueEmail[i],
    });
  }

  await pool.end();
  console.log("Close Connection");

  /*
  const user: typeof UsersTable.$inferInsert = {
    name: "John",
    age: 30,
    email: "john@example.com",
  };

  await db.insert(UsersTable).values(user);
  console.log("New user created!");

  const users = await db.select().from(UsersTable);
  console.log("Getting all users from the database: ", users);
  */

  /*
  const users: {
    id: number;
    name: string;
    age: number;
    email: string;
  }[]
  */

  /* await db
    .update(usersTable)
    .set({
      age: 31,
    })
    .where(eq(usersTable.email, user.email));
  console.log("User info updated!");
  */

  // await db.delete(usersTable).where(eq(usersTable.email, user.email));
  // console.log("User deleted!");
}
