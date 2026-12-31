import styles from "./ReviewList.module.scss";
import { Heading } from "@/elements/Heading/Heading";
import { Review } from "@/lib/types";
import { Paragraph } from "@/elements/Paragraph/Paragraph";
import { VerdictBadge } from "@/components/VerdictBadge/VerdictBadge";

const splitReview = (text: string) => {
  const end = text.search(/[.!?]\s/); // First . ! or ? followed by a space
  if (end === -1) return { lead: text, rest: "" }; // Only one sentence
  return { lead: text.slice(0, end + 1), rest: text.slice(end + 1).trim() };
};

export const ReviewList = ({ reviews }: { reviews: Review[] }) => {
  const renderReviews = () => {
    if (reviews.length === 0) {
      return (
        <div className={styles.noReviews}>
          <Paragraph>Nobody in your Benchmark has reviewed this yet.</Paragraph>
        </div>
      );
    }

    return reviews.map((review, index) => {
      const { lead, rest } = splitReview(review.reviewDescription);

      return (
        <div key={`${review.name}-${index}`} className={styles.reviewBox}>
          <div className={styles.reviewBoxHeading}>
            <VerdictBadge recommendation={review.recommendation} />
            <Heading as="h3" size="sm">
              {lead}
            </Heading>
            {rest && <Paragraph>{rest}</Paragraph>}
          </div>
          <p className={styles.reviewerName}>{review.name}</p>
        </div>
      );
    });
  };

  return (
    <div className={styles.reviewListContainer}>
      <div className={styles.reviewListHeadingWrapper}>
        <Heading as="h2" size="md">
          From your top 3 reviewers
        </Heading>
      </div>
      <div className={styles.reviewList}>{renderReviews()}</div>
    </div>
  );
};
