import { createFileRoute } from "@tanstack/react-router";
import { Note } from "@/features/notes/components/note";

const NoteRouteComponent = () => {
  const { noteId } = Route.useParams();

  return <Note noteId={noteId} />;
};

export const Route = createFileRoute("/_app/notes/$noteId")({
  component: NoteRouteComponent,
});
