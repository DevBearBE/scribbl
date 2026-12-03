import { tv } from "tailwind-variants";

export const navItem = tv({
  slots: {
    root: "h-11 px-3 flex items-center gap-3 rounded-lg transition-colors",
    label: "group-data-[collapsed=true]/sidebar:sr-only",
  },
  variants: {
    isInteractive: {
      true: {
        root: [
          "hover:bg-neutral-100",
          "data-[status=active]:bg-tapestry-500/10 data-[status=active]:text-tapestry-700",
          "data-[status=active]:ring-1 data-[status=active]:ring-inset data-[status=active]:ring-tapestry-700",
        ],
      },
    },
    iconPosition: {
      start: { root: "" },
      end: { root: "flex-row-reverse" },
    },
    showLabel: {
      true: { label: "" },
      false: { label: "sr-only" },
    },
  },
});
