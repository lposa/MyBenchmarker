import { FC } from "react";
import styles from "./Navbar.module.scss";
import Link from "next/link";
import { DEFAULT_REGION, PAGE_NAME_ENUM, REGIONS } from "@/constants";
import { Dropdown } from "@/elements/Dropdown/Dropdown";

export const Navbar: FC = () => {
  return (
    <header className={styles.header}>
      <Link href={PAGE_NAME_ENUM.HOME} className={styles.logo}>
        MyBenchmarker
      </Link>

      <Dropdown
        label="Region"
        name="region"
        options={REGIONS}
        defaultValue={DEFAULT_REGION}
      />
    </header>
  );
};
