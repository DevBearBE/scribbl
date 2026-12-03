import { Button as BaseButton } from "@base-ui/react/button";
import type { VariantProps } from "tailwind-variants";
import { button } from "./button.styles";
import { ButtonTokens } from "./button.tokens";

type ButtonProps = Omit<BaseButton.Props, "className"> &
  VariantProps<typeof button> & { className?: string };

export const Button = ({ className, variant, size, ...props }: ButtonProps) => {
  const tokens = ButtonTokens.useResolved({ size, variant });

  return <BaseButton className={button({ ...tokens, className })} {...props} />;
};
