import styles from "./VerdictBadge.module.scss";
import {Paragraph} from "@/elements/Paragraph/Paragraph";
import clsx from "clsx";

const CHECK_PATH = "M2 7.5 5.5 11 12 3.5";
const CROSS_PATH = "M3 3l8 8M11 3l-8 8";

interface IVerdictBadgeProps {
    recommendation: boolean
    onDark?: boolean
}

export const VerdictBadge = ({recommendation, onDark}:IVerdictBadgeProps) => {
    return (
        <span className={clsx(
            styles.verdictBadge,
            recommendation && styles.recommended,
            onDark && styles.onDark,
        )}>
            <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
            >
                <path d={recommendation ? CHECK_PATH : CROSS_PATH} />
            </svg>
            {recommendation ? <Paragraph>Recommends</Paragraph> : <Paragraph>Doesn&#39;t Recommend</Paragraph>}
        </span>
    )
}