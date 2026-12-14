import type { SavableNote, UpdatableNote } from "@scribbl/core/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetcher } from "@/lib/functions/api/fetcher";
import type { NoteResponse } from "../types";
import { notesKey, notesPath } from "./constants";

const useInvalidateNotes = () => {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: notesKey });
};

export const useCreateNote = () => {
  const invalidateNotes = useInvalidateNotes();

  return useMutation({
    mutationFn: (note: SavableNote) =>
      fetcher<NoteResponse>(notesPath(), {
        method: "POST",
        body: JSON.stringify(note),
      }),
    onSuccess: invalidateNotes,
  });
};

export const useUpdateNote = (id: string) => {
  const invalidateNotes = useInvalidateNotes();

  return useMutation({
    mutationFn: (note: UpdatableNote) =>
      fetcher<NoteResponse>(notesPath(id), {
        method: "PATCH",
        body: JSON.stringify(note),
      }),
    onSuccess: invalidateNotes,
  });
};

export const useDeleteNote = (id: string) => {
  const queryClient = useQueryClient();
  const invalidateNotes = useInvalidateNotes();

  return useMutation({
    mutationFn: () => fetcher<void>(notesPath(id), { method: "DELETE" }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: [...notesKey, "detail", id] });
      return invalidateNotes();
    },
  });
};
