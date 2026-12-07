import { cn } from "@/lib/utils";

import styles from "./card-beam.module.css";

type CardBeamProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * A framed surface with a slow gold beam orbiting the border and a softer
 * scanning sweep drifting across the card. Both beams are decorative, so they
 * stay out of the accessibility tree and drop out under reduced motion.
 */
export function CardBeam({ children, className }: CardBeamProps) {
  return (
    <div className={cn(styles.card, className)}>
      <span aria-hidden="true" className={styles.scan} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
