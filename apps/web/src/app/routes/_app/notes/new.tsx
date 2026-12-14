import { createFileRoute } from "@tanstack/react-router";
import { Note } from "@/features/notes/components/note";

const NewNoteRouteComponent = () => <Note />;

export const Route = createFileRoute("/_app/notes/new")({
  component: NewNoteRouteComponent,
});
