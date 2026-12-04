import { noteParamsSchema } from "@scribbl/core/contracts";
import { deleteNote } from "@scribbl/db/queries";
import { defineHandler, type H3Event, HTTPError } from "nitro";
import { getValidatedRouterParams } from "nitro/h3";
import { retrieveSessionUser } from "../../utils/functions/session";

export default defineHandler(async (event: H3Event) => {
  const user = await retrieveSessionUser(event);
  const { id } = await getValidatedRouterParams(event, noteParamsSchema);

  const deletedNote = await deleteNote(id, user.id);

  if (!deletedNote) throw new HTTPError({ status: 404 });

  event.res.status = 204;

  return null;
});
