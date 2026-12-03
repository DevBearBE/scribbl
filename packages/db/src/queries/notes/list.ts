import { db } from "../../drizzle";
import type { Note } from "../../types/notes";

export const listNotes = (authorId: string): Promise<Array<Note>> =>
  db.query.notes.findMany({
    where: { authorId },
    with: { tags: true },
    orderBy: { createdAt: "desc" },
  });
