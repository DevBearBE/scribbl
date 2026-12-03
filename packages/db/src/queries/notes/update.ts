import { and, eq } from "drizzle-orm";
import { db } from "../../drizzle";
import { notesTable } from "../../schemas/notes";
import { notesTagsTable } from "../../schemas/notes-tags";
import type { Note, UpdatableNote } from "../../types";
import { linkTags } from "./helpers/link-tags";

export const updateNote = (
  id: string,
  payload: UpdatableNote,
  authorId: string,
): Promise<Note | undefined> =>
  db.transaction(async (tx) => {
    const [note] = await tx
      .update(notesTable)
      .set({
        topic: payload.topic,
        content: payload.content,
        updatedAt: new Date(),
      })
      .where(and(eq(notesTable.id, id), eq(notesTable.authorId, authorId)))
      .returning();

    if (!note) return undefined;

    if (payload.tags) {
      await tx.delete(notesTagsTable).where(eq(notesTagsTable.noteId, id));

      await linkTags(tx, id, payload.tags);
    }

    return tx.query.notes.findFirst({
      where: { id },
      with: { tags: true },
    });
  });
