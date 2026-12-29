import type { ComponentProps, FC } from "react";
import styles from "./Dropdown.module.scss";

type DropdownOption = {
  value: string;
  label: string;
};

type DropdownProps = Omit<
  ComponentProps<"select">,
  "children" | "className" | "multiple" | "size"
> & {
  label: string;
  options: readonly DropdownOption[];
};

export const Dropdown: FC<DropdownProps> = ({
  label,
  options,
  ...selectProps
}) => (
  <label className={styles.dropdown}>
    {label}
    <select className={styles.select} {...selectProps}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);
