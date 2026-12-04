import { noteParamsSchema } from "@scribbl/core/contracts";
import { updateNote } from "@scribbl/db/queries";
import { updatableNoteSchema } from "@scribbl/db/types";
import { defineHandler, type H3Event, HTTPError } from "nitro";
import { getValidatedRouterParams, readValidatedBody } from "nitro/h3";
import { retrieveSessionUser } from "../../utils/functions/session";

export default defineHandler(async (event: H3Event) => {
  const user = await retrieveSessionUser(event);
  const { id } = await getValidatedRouterParams(event, noteParamsSchema);
  const body = await readValidatedBody(event, updatableNoteSchema);

  const note = await updateNote(id, body, user.id);

  if (!note)
    throw new HTTPError({
      status: 404,
      message: "Note not available or does not exist",
    });

  return note;
});
