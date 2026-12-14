type NotesListProps = {
  search: string;
};

export const NotesList = ({ search }: NotesListProps) => {
  return (
    <>
      <p>the list</p>
      {search.length !== 0 && <p>looking for {search}</p>}
    </>
  );
};
