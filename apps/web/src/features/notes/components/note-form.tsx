import { Button, Form, Input, Textarea, toastManager } from "@scribbl/ui";
import { useNavigate } from "@tanstack/react-router";
import { useCreateNote } from "../api/mutations";

type NoteFormValues = {
  topic: string;
  content: string;
};

export const NoteForm = () => {
  const navigate = useNavigate();
  const { mutate, isPending } = useCreateNote();

  const onSubmit = ({ topic, content }: NoteFormValues) =>
    mutate(
      {
        topic,
        content,
        tags: [],
      },
      {
        onSuccess: () => {
          toastManager.add({ title: "Note saved", type: "success" });
          navigate({ to: "/notes" });
        },
        onError: (error) => {
          toastManager.add({
            title: "Note could not be saved",
            description: error.message,
            type: "error",
          });
        },
      },
    );
  return (
    <Form<NoteFormValues>
      onFormSubmit={onSubmit}
      className="flex flex-col gap-5 p-4"
    >
      <Input name="topic" label="Topic" required />
      <Textarea name="content" label="Content" rows={8} />
      <Button className="w-fit mx-auto" type="submit" disabled={isPending}>
        Save
      </Button>
    </Form>
  );
};
