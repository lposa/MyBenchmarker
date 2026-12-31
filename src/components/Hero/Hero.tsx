import styles from "./Hero.module.scss";
import { ReactNode } from "react";
import Image from "next/image";

interface IHeroProps {
  imageUrl: string;
  imageAlt: string;
  children?: ReactNode;
}

export const Hero = ({ imageUrl, imageAlt, children }: IHeroProps) => {
  return (
    <section className={styles.hero} data-hero>
      <div className={styles.content}>{children}</div>
      <div className={styles.imageContainer}>
        {imageUrl && (
          <Image
            key={imageUrl}
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(width < 1024px) 100vw, 65vw"
            loading="eager"
            className={styles.image}
          />
        )}
      </div>
    </section>
  );
};
