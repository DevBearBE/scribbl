import { createNote } from "@scribbl/db/queries";
import { savableNoteSchema } from "@scribbl/db/types";
import { defineHandler, type H3Event } from "nitro";
import { readValidatedBody } from "nitro/h3";
import { retrieveSessionUser } from "../../utils/functions/session";

export default defineHandler(async (event: H3Event) => {
  const user = await retrieveSessionUser(event);
  const body = await readValidatedBody(event, savableNoteSchema);

  return createNote(body, user.id);
});
