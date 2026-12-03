import type { VariantProps } from "tailwind-variants";
import { createTokens } from "../../../utils/context/create-tokens";
import type { navItem } from "./nav-item.styles";

type NavItemTokens = Required<
  Pick<VariantProps<typeof navItem>, "isInteractive" | "iconPosition">
> & {
  showLabel: boolean;
  isExternal: boolean;
};

export const NavItemTokens = createTokens<NavItemTokens>({
  isInteractive: true,
  iconPosition: "start",
  showLabel: true,
  isExternal: false,
});
