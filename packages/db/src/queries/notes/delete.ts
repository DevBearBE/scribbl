import { and, eq } from "drizzle-orm";
import { db } from "../../drizzle";
import { notesTable } from "../../schemas/notes";

export const deleteNote = async (
  id: string,
  authorId: string,
): Promise<boolean> => {
  const deleted = await db
    .delete(notesTable)
    .where(and(eq(notesTable.id, id), eq(notesTable.authorId, authorId)))
    .returning({ id: notesTable.id });

  return deleted.length > 0;
};
