import { inArray } from "drizzle-orm";
import type { db } from "../../../drizzle";
import { notesTagsTable } from "../../../schemas/notes-tags";
import { tagsTable } from "../../../schemas/tags";
import type { Tag } from "../../../types";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

export const linkTags = async (
  tx: Tx,
  noteId: string,
  names: Array<string>,
): Promise<Array<Tag>> => {
  if (names.length === 0) return [];

  await tx
    .insert(tagsTable)
    .values(names.map((name) => ({ name })))
    .onConflictDoNothing();

  const tags = await tx
    .select()
    .from(tagsTable)
    .where(inArray(tagsTable.name, names));

  await tx
    .insert(notesTagsTable)
    .values(tags.map((tag) => ({ noteId, tagId: tag.id })));

  return tags;
};
