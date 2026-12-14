import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/notes/")({
  component: () => <p>Select a note</p>,
});
