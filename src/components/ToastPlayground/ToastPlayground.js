import React from "react";

import Button from "../Button";
import { ToastContext } from "../ContextProviders/ToastProvider";

import styles from "./ToastPlayground.module.css";
import { VARIANT_OPTIONS } from "../../constants";

function ToastPlayground() {
  const [toast, setToast] = React.useState({});
  const { addToast } = React.use(ToastContext);

  const handleSubmit = (event) => {
    event.preventDefault();
    addToast({ ...toast, id: crypto.randomUUID() });
    setToast({ message: "", variant: "notice" });
  };

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <form
        className={styles.controlsWrapper}
        onSubmit={handleSubmit}
      >
        <div className={styles.row}>
          <label
            htmlFor="message"
            className={styles.label}
            style={{ alignSelf: "baseline" }}
          >
            Message
          </label>
          <div className={styles.inputWrapper}>
            <textarea
              required
              id="message"
              className={styles.messageInput}
              onChange={(event) =>
                setToast({ ...toast, message: event.target.value })
              }
              value={toast.message || ""}
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label}>Variant</div>
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            {Object.values(VARIANT_OPTIONS).map((option) => {
              return (
                <label key={option} htmlFor={`variant-${option}`}>
                  <input
                    required
                    id={`variant-${option}`}
                    type="radio"
                    name="variant"
                    value={option}
                    checked={toast.variant === option}
                    onChange={(event) => {
                      setToast({
                        ...toast,
                        variant: event.target.value,
                      });
                    }}
                  />
                  {option}
                </label>
              );
            })}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label} />
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            <Button>Pop Toast!</Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ToastPlayground;
