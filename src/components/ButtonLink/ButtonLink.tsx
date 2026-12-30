import type { ComponentProps } from "react";
import clsx from "clsx";
import styles from "./ButtonLink.module.scss";

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: "primary" | "secondary";
};

export const ButtonLink = ({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) => {
  return (
    <a className={clsx(styles.button, styles[variant], className)} {...props}>
      {children}
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 11 11 3M5 3h6v6" />
      </svg>
    </a>
  );
};
