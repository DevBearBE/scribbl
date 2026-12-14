import { queryOptions } from "@tanstack/react-query";
import { fetcher } from "@/lib/functions/api/fetcher";
import type { NoteResponse } from "../types";
import { notesKey, notesPath } from "./constants";

export const findAllNotesQuery = () =>
  queryOptions({
    queryKey: [...notesKey, "all"],
    queryFn: () => fetcher<Array<NoteResponse>>(notesPath()),
  });

export const findNoteQuery = (id: string) =>
  queryOptions({
    queryKey: [...notesKey, "detail", id],
    queryFn: () => fetcher<NoteResponse>(notesPath(id)),
  });
