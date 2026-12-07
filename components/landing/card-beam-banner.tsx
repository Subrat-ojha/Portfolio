import type { CSSProperties } from "react";

import {
  cardBeamBannerConfig,
  type CardBeamCard,
} from "@/config/card-beam";

import styles from "./card-beam-banner.module.css";

const cards = cardBeamBannerConfig.cards;

const PARTICLES = Array.from({ length: 18 }, (_, index) => ({
  x: ((index * 37) % 80) - 40,
  y: ((index * 53) % 70) - 35,
  top: 8 + ((index * 41) % 84),
  size: 1 + (index % 3) * 0.5,
  delay: (index % 9) * 0.45,
  drift: ((index % 5) - 2) * 8,
}));

function CardFace({
  card,
  index,
  scan,
}: {
  card: CardBeamCard;
  index: number;
  scan: boolean;
}) {
  return (
    <div className={scan ? `${styles.card} ${styles.scanCard}` : styles.card}>
      <div className={styles.head}>
        <span className={styles.eyebrow}>{card.eyebrow}</span>
        <span className={styles.index}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {scan ? (
        <div className={styles.terminal}>
          {card.scan.map((line, lineIndex) => (
            <span key={`${card.id}-${lineIndex}`}>{line}</span>
          ))}
          <span aria-hidden="true" className={styles.cursor} />
        </div>
      ) : (
        <div>
          <p className={styles.title}>{card.title}</p>
          <p className={styles.note}>{card.note}</p>
        </div>
      )}
    </div>
  );
}

function CardTrack({ scan }: { scan: boolean }) {
  return (
    <div className={styles.track} aria-hidden="true">
      {[0, 1].map((copy) => (
        <div className={styles.group} key={copy}>
          {cards.map((card, index) => (
            <CardFace
              key={`${copy}-${card.id}`}
              card={card}
              index={index}
              scan={scan}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * A seamless strip of profile cards with a scanner beam at its center. Cards
 * left of the beam appear as terminal readouts while the right side stays in
 * its normal state, mirroring the card beam lab. The strip pauses on hover so
 * the cards can be read. Screen readers get one summary label instead of the
 * duplicated marquee content.
 */
export function CardBeamBanner() {
  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={cardBeamBannerConfig.label}
    >
      <div className={styles.viewport}>
        <div className={styles.layer}>
          <CardTrack scan={false} />
        </div>
        <div className={`${styles.layer} ${styles.scanLayer}`}>
          <CardTrack scan />
        </div>
        <span aria-hidden="true" className={styles.scanner}>
          <span className={styles.glow} />
          <span className={styles.beam} />
        </span>
        <span aria-hidden="true" className={styles.particles}>
          {PARTICLES.map((particle, index) => (
            <span
              className={styles.particle}
              key={index}
              style={
                {
                  "--x": `${particle.x}px`,
                  "--y": `${particle.y}px`,
                  "--top": `${particle.top}%`,
                  "--size": `${particle.size}px`,
                  "--delay": `${particle.delay}s`,
                  "--drift": `${particle.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      </div>
    </div>
  );
}
