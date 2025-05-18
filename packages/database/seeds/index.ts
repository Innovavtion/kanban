import UsersSeed from "./users";

async function SeedData() {
  console.log(`Start seeding ...`);

  await UsersSeed();

  console.log(`Seeding finished.`);
}

SeedData()
  .catch(async (e) => {
    console.error(`There was an error while seeding: ${e}`);
    process.exit(1);
  })
  .finally(async () => {
    console.log("Seed End");
  });
