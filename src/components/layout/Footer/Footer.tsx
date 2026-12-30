import styles from "./Footer.module.scss";
import { Paragraph } from "@/elements/Paragraph/Paragraph";

export const Footer = () => {
  return (
    <div className={styles.footer}>
      <div>
        <Paragraph>Streaming data from</Paragraph>
        <a href="https://www.justwatch.com">JustWatch</a>
      </div>

      <div>
        <Paragraph>Images and details from</Paragraph>
        <a href="https://www.themoviedb.org">TMDB</a>
      </div>

      <div>
        <Paragraph>LP Development</Paragraph>
      </div>
    </div>
  );
};
