import { tv } from "tailwind-variants";

export const toast = tv({
  slots: {
    viewport: "fixed z-50 flex w-full max-w-sm flex-col gap-2",
    root: [
      "relative flex flex-col gap-0.5 rounded-xl border border-neutral-200 bg-white py-3 pl-4 pr-10 shadow-md",
      "data-[type=error]:border-danger-500",
      "data-[type=success]:border-green-600 data-[type=success]:bg-green-600/10",
    ],
    title: "text-sm font-bold text-neutral-900",
    description: "text-sm text-neutral-600",
    close: "absolute top-3 right-3 text-neutral-400",
  },
  variants: {
    position: {
      "top-right": { viewport: "top-6 right-6" },
      "bottom-right": { viewport: "bottom-6 right-6" },
    },
  },
});
