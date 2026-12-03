import { defineRelations } from "drizzle-orm";
import { account, session, user, verification } from "./auth";
import { notesTable } from "./notes";
import { notesTagsTable } from "./notes-tags";
import { tagsTable } from "./tags";

export const schema = {
  account,
  notes: notesTable,
  notesTags: notesTagsTable,
  session,
  tags: tagsTable,
  user,
  verification,
};

export const relations = defineRelations(schema, (relation) => ({
  user: {
    sessions: relation.many.session({
      from: relation.user.id,
      to: relation.session.userId,
    }),
    accounts: relation.many.account({
      from: relation.user.id,
      to: relation.account.userId,
    }),
    notes: relation.many.notes({
      from: relation.user.id,
      to: relation.notes.authorId,
    }),
  },
  notes: {
    author: relation.one.user({
      from: relation.notes.authorId,
      to: relation.user.id,
    }),
    tags: relation.many.tags({
      from: relation.notes.id.through(relation.notesTags.noteId),
      to: relation.tags.id.through(relation.notesTags.tagId),
    }),
  },
  session: {
    user: relation.one.user({
      from: relation.session.userId,
      to: relation.user.id,
    }),
  },
  account: {
    user: relation.one.user({
      from: relation.account.userId,
      to: relation.user.id,
    }),
  },
}));
