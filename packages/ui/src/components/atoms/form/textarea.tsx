import { Field } from "@base-ui/react/field";
import { field } from "./field.styles";
import { FieldShell, type FieldShellProps } from "./field-shell";

type TextareaProps = Omit<Field.Control.Props, "className" | "name"> &
  Omit<FieldShellProps, "children"> & { className?: string; rows?: number };

export const Textarea = ({
  name,
  label,
  rows,
  required,
  className,
  ...props
}: TextareaProps) => {
  const styles = field();

  return (
    <FieldShell name={name} label={label} required={required}>
      <Field.Control
        render={<textarea rows={rows} />}
        className={styles.textarea({ className })}
        required={required}
        {...props}
      />
    </FieldShell>
  );
};
