export const notesKey = ["notes"] as const;

export const notesPath = (id?: string) =>
  ["/api/notes", id].filter(Boolean).join("/");
