import { Button, Icon, SearchInput } from "@scribbl/ui";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { NotesList } from "./components/notes-list";

export const NotesPage = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const navigate = useNavigate();

  return (
    <section className="h-full grid grid-cols-4">
      <aside className="p-4 flex flex-col gap-6 border-r border-r-neutral-200">
        <section className="grid grid-cols-[1fr_auto] gap-2">
          <SearchInput
            name="search-note"
            value={searchTerm}
            onValueChange={setSearchTerm}
            onClear={() => setSearchTerm("")}
          />
          <Button
            variant="secondary"
            size="icon"
            aria-label="New note"
            onClick={() => navigate({ to: "/notes/new" })}
          >
            <Icon name="plus" />
          </Button>
        </section>
        <section className="flex-1">
          <NotesList search={searchTerm} />
        </section>
      </aside>
      <section className="col-span-3">
        <Outlet />
      </section>
    </section>
  );
};
