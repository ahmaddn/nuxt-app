import { fruitsTable } from "../db/scheme";
import { useDrizzle } from "../utils/drizzle";

export const database = ["apple", "banana", "cherry"];

export default defineEventHandler(async (event) => {
  const fruits = useDrizzle().select().from(fruitsTable).all();
  return { fruits };
});
