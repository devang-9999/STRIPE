"use client";

import Image from "next/image";
import styles from "./StripeHeroBackground.module.css";

export default function StripeHeroBackground() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.waveContainer}>
        <Image
          src="/wave-fallback-desktop.webp"
          alt="Stripe gradient wave"
          fill
          priority
          className={styles.wave}
        />
      </div>

      <div className={styles.glow}></div>

      <div className={styles.noise}></div>
    </div>
  );
}