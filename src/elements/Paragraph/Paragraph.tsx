import type { FC, ReactNode } from "react";
import styles from "./Paragraph.module.scss";

type ParagraphProps = {
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

export const Paragraph: FC<ParagraphProps> = ({ size = "md", children }) => (
  <p className={`${styles.paragraph} ${styles[size]}`}>{children}</p>
);
