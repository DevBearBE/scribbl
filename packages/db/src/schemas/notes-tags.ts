import { index, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";
import { notesTable } from "./notes";
import { tagsTable } from "./tags";

export const notesTagsTable = pgTable(
  "notes_tags",
  {
    noteId: uuid("note_id")
      .notNull()
      .references(() => notesTable.id, { onDelete: "cascade" }),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => tagsTable.id, { onDelete: "cascade" }),
  },
  (table) => [
    primaryKey({ columns: [table.noteId, table.tagId] }),
    index("notes_tags_tagId_idx").on(table.tagId),
  ],
);
