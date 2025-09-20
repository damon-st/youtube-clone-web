// TODO: Create a script to seed categories

import { db } from "@/db";
import { categories } from "@/db/schema";

const categorisNames = [
  "Cars and vehicles",
  "Comedy",
  "Education",
  "Gaming",
  "Entertainment",
  "Film and animation",
  "How-to and style",
  "Music",
  "News and politics",
  "People and blogs",
  "Pets and animals",
  "Science and technology",
  "Sports",
  "Travel and events",
];

async function main() {
  console.log("Seeding categoriess...");

  try {
    const values = categorisNames.map((name) => ({
      name,
      description: `Videos related to ${name.toLowerCase()}`,
    }));
    await db.insert(categories).values(values);
    console.log("Categories seeded successfully");
  } catch (error) {
    console.error("[ERROR_SENDING_CATEGORIES]", error);
    process.exit(1);
  }
}

main();
