"use client";
import styles from "./SegmentedButtons.module.scss";
import clsx from "clsx";

type Options = {
  name: string;
  value: string;
};

interface ISegmentedButtons {
  label: string; // Read by screen readers, not shown
  options: Options[];
  value: string;
  onChange: (value: string) => void;
  onDark?: boolean;
}

export const SegmentedButtons = ({
  label,
  options,
  value,
  onChange,
  onDark,
}: ISegmentedButtons) => {
  return (
    <div
      role="group"
      aria-label={label}
      className={clsx(
        styles.segmentedButtonsContainer,
        onDark && styles.onDark,
      )}
    >
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          aria-pressed={option.value === value}
          className={clsx(
            styles.segmentedButton,
            option.value === value && styles.active,
          )}
          onClick={() => onChange(option.value)}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
};
