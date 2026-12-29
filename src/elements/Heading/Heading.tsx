import type { FC, ReactNode } from "react";
import styles from "./Heading.module.scss";

type HeadingProps = {
  /** The HTML tag. Choose it for the page structure, not for how it looks. */
  as: "h1" | "h2" | "h3" | "p";
  size: "sm" | "md" | "lg" | "xl" | "xxl";
  children: ReactNode;
};

export const Heading: FC<HeadingProps> = ({ as: Tag, size, children }) => (
  <Tag className={`${styles.heading} ${styles[size]}`}>{children}</Tag>
);
