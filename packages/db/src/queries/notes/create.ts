import { db } from "../../drizzle";
import { notesTable } from "../../schemas/notes";
import type { Note, SavableNote } from "../../types";
import { linkTags } from "./helpers/link-tags";

export const createNote = (
  payload: SavableNote,
  authorId: string,
): Promise<Note> =>
  db.transaction(async (tx) => {
    const [note] = await tx
      .insert(notesTable)
      .values({ topic: payload.topic, content: payload.content, authorId })
      .returning();

    return {
      ...note,
      tags: await linkTags(tx, note.id, payload.tags),
    };
  });
