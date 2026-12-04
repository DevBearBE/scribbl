import { noteParamsSchema } from "@scribbl/core/contracts";
import { findNote } from "@scribbl/db/queries";
import { defineHandler, type H3Event, HTTPError } from "nitro";
import { getValidatedRouterParams } from "nitro/h3";
import { retrieveSessionUser } from "../../utils/functions/session";

export default defineHandler(async (event: H3Event) => {
  const user = await retrieveSessionUser(event);
  const { id } = await getValidatedRouterParams(event, noteParamsSchema);

  const note = await findNote(id, user.id);

  if (!note)
    throw new HTTPError({
      status: 404,
      message: "Note is not available or does not exist",
    });

  return note;
});
