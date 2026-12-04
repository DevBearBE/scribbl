import { listNotes } from "@scribbl/db/queries";
import { defineHandler, type H3Event } from "nitro";
import { retrieveSessionUser } from "../../utils/functions/session";

export default defineHandler(async (event: H3Event) => {
  const user = await retrieveSessionUser(event);

  return listNotes(user.id);
});
