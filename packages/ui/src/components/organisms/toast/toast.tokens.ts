import type { VariantProps } from "tailwind-variants";
import { createTokens } from "../../../utils/context/create-tokens";
import type { toast } from "./toast.styles";

type ToastTokensType = Required<Pick<VariantProps<typeof toast>, "position">>;

export const ToastTokens = createTokens<ToastTokensType>({
  position: "top-right",
});
