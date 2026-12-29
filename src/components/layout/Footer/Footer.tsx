import styles from "./Footer.module.scss"
import {Paragraph} from "@/elements/Paragraph/Paragraph";
import Link from "next/link";

export const Footer = () => {
    return (
        <div className={styles.footer}>
            <div>
            <Paragraph>
                Streaming data from
            </Paragraph>
                <Link href="/">
                    JustWatch
                </Link>
            </div>

            <div>
                <Paragraph>
                    Images and details from
                </Paragraph>
                <Link href="/">
                    TMDB
                </Link>
            </div>

            <div>
                <Paragraph>
                    LP Development
                </Paragraph>
            </div>
        </div>
    )
}