import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { z } from "zod";
import { notesTable } from "../../schemas/notes";
import { tagNameSchema, tagSchema } from "../tags";

export const baseNoteSchema = createSelectSchema(notesTable);
export type BaseNote = z.infer<typeof baseNoteSchema>;

export const noteSchema = baseNoteSchema.extend({
  tags: z.array(tagSchema),
});
export type Note = z.infer<typeof noteSchema>;

export const savableNoteSchema = createInsertSchema(notesTable)
  .pick({
    topic: true,
    content: true,
  })
  .extend({
    topic: z.string().trim().min(1),
    tags: z.array(tagNameSchema).transform((tags) => [...new Set(tags)]),
  });
export type SavableNote = z.infer<typeof savableNoteSchema>;

export const updatableNoteSchema = savableNoteSchema.partial();
export type UpdatableNote = z.infer<typeof updatableNoteSchema>;
