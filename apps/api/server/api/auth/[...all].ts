import { defineHandler, type H3Event } from "nitro";
import { auth } from "../../utils/auth";

export default defineHandler((event: H3Event) => auth.handler(event.req));
