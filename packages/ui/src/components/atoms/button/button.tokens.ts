import type { VariantProps } from "tailwind-variants";
import { createTokens } from "../../../utils/context/create-tokens";
import type { button } from "./button.styles";

type ButtonTokensType = Required<
  Pick<VariantProps<typeof button>, "size" | "variant">
>;

export const ButtonTokens = createTokens<ButtonTokensType>({
  size: "default",
  variant: "primary",
});
