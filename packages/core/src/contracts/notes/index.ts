import { z } from "zod";

export const noteParamsSchema = z.object({ id: z.uuid() });
