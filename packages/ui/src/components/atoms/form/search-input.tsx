import type { ComponentProps } from "react";
import { Button } from "../button/button";
import { Icon } from "../icon/icon";
import { Input } from "./input";

type SearchInputProps = Omit<ComponentProps<typeof Input>, "trailing"> & {
  onClear: () => void;
};

export const SearchInput = ({
  onClear,
  onValueChange,
  ...props
}: SearchInputProps) => {
  return (
    <Input
      leadingIcon="search"
      {...props}
      onValueChange={(value, details) =>
        onValueChange?.(value.trimStart(), details)
      }
      trailing={
        props.value && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClear}
          >
            <Icon name="xmark" />
          </Button>
        )
      }
    />
  );
};
