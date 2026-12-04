import { type H3Event, HTTPError } from "nitro";
import { auth } from "../auth";

export const retrieveSessionUser = async (event: H3Event) => {
  const session = await auth.api.getSession({ headers: event.req.headers });

  if (!session) throw new HTTPError({ status: 401 });

  return session.user;
};
