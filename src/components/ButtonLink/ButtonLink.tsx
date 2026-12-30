import type { ComponentProps } from "react";
import Link from "next/link";
import clsx from "clsx";
import styles from "./ButtonLink.module.scss";

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** Start it with "/" for a page on this site. Other links get an arrow. */
  href: string;
  variant?: "primary" | "secondary";
};

export const ButtonLink = ({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) => {
  const buttonClassName = clsx(styles.button, styles[variant], className);

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={buttonClassName} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={buttonClassName} {...props}>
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
