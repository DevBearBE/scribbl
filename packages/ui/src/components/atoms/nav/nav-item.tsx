import type { ComponentProps } from "react";
import type { VariantProps } from "tailwind-variants";
import { Icon } from "../icon/icon";
import type { IconName } from "../icon/icon-list";
import { navItem } from "./nav-item.styles";
import { NavItemTokens } from "./nav-item.tokens";

type NavItemProps = Omit<ComponentProps<"a">, "children"> &
  VariantProps<typeof navItem> & {
    icon: IconName;
    children: string;
    isExternal?: boolean;
  };

export const NavItem = ({
  icon,
  isInteractive,
  iconPosition,
  showLabel,
  isExternal,
  className,
  children,
  ...props
}: NavItemProps) => {
  const tokens = NavItemTokens.useResolved({
    isInteractive,
    iconPosition,
    showLabel,
    isExternal,
  });
  const { root, label } = navItem(tokens);

  return (
    <a
      className={root({
        isInteractive: tokens.isInteractive,
        iconPosition: tokens.iconPosition,
        className,
      })}
      {...props}
      {...(tokens.isExternal && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
    >
      <Icon name={icon} />
      <span className={label()}>{children}</span>
    </a>
  );
};
