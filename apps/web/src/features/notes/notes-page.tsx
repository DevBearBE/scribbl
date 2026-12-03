import { Button, Heading } from "@scribbl/ui";
import { NotesTokens } from "./tokens";

export const NotesPage = () => (
  <NotesTokens>
    <Heading>All Notes</Heading>
    <Button>New note</Button>
  </NotesTokens>
);
