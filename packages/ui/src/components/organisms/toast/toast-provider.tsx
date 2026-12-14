import { Toast } from "@base-ui/react/toast";
import type { PropsWithChildren } from "react";
import type { VariantProps } from "tailwind-variants";
import { Icon } from "../../atoms/icon/icon";
import { toastManager } from "../../atoms/toast/toast-manager";
import { toast } from "./toast.styles";
import { ToastTokens } from "./toast.tokens";

type ToastProviderProps = PropsWithChildren<VariantProps<typeof toast>>;

const ToastList = () => {
  const { toasts } = Toast.useToastManager();
  const styles = toast();

  return toasts.map((toastItem) => (
    <Toast.Root key={toastItem.id} toast={toastItem} className={styles.root()}>
      <Toast.Title className={styles.title()} />
      <Toast.Description className={styles.description()} />
      <Toast.Close aria-label="Close" className={styles.close()}>
        <Icon name="xmark" />
      </Toast.Close>
    </Toast.Root>
  ));
};

export const ToastProvider = ({ children, position }: ToastProviderProps) => {
  const tokens = ToastTokens.useResolved({ position });
  const styles = toast(tokens);

  return (
    <Toast.Provider toastManager={toastManager}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className={styles.viewport()}>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
};
