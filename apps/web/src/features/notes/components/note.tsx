import { NoteForm } from "./note-form";

type NoteProps = {
  noteId?: string;
};

export const Note = ({ noteId }: NoteProps) => {
  console.log(noteId ?? "new");
  return <NoteForm />;
};
