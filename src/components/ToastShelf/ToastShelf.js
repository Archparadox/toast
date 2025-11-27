import React from "react";

import Toast from "../Toast";
import styles from "./ToastShelf.module.css";
import { ToastContext } from "../ContextProviders/ToastProvider";

function ToastShelf() {
  const { toasts } = React.use(ToastContext);

  return (
    <ol
      className={styles.wrapper}
      role="region"
      aria-live="polite"
      aria-label="Notification"
    >
      {toasts?.map((item) => {
        return (
          <li key={item.id} className={styles.toastWrapper}>
            <Toast variant={item.variant} id={item.id}>
              {item.message}
            </Toast>
          </li>
        );
      })}
    </ol>
  );
}

export default ToastShelf;
