import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { z } from "zod";
import { tagsTable } from "../../schemas/tags";

export const tagNameSchema = z.string().trim().toLowerCase().min(1);

export const tagSchema = createSelectSchema(tagsTable);
export type Tag = z.infer<typeof tagSchema>;

export const savableTagSchema = createInsertSchema(tagsTable)
  .pick({ name: true })
  .extend({ name: tagNameSchema });
export type SavableTag = z.infer<typeof savableTagSchema>;
