import { db } from "../../drizzle";
import type { Note } from "../../types/notes";

export const findNote = (
  id: string,
  authorId: string,
): Promise<Note | undefined> =>
  db.query.notes.findFirst({
    where: { id, authorId },
    with: { tags: true },
  });
