"use client";

import Image from "next/image";
import styles from "./ConferenceHero.module.css";

export default function ConferenceHero({
  imagePath = "/stripe.webp",
  title = "The internet economy conference",
  buttonText = "Join us at Sessions",
  date = "29–30 April 2026",
  location = "Moscone West, San Francisco",
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.imageContainer}>
        <Image
          src={imagePath}
          alt="Conference"
          fill
          priority
          className={styles.image}
        />

        <div className={styles.overlay}>
          <div className={styles.topLeft}>
            <h1>{title}</h1>
            <button className={styles.button}>{buttonText} →</button>
          </div>

          <div className={styles.bottomLeft}>
            <span className={styles.brand}>stripe</span> sessions
          </div>

          <div className={styles.bottomCenter}>{date}</div>

          <div className={styles.bottomRight}>{location}</div>
        </div>
      </div>
    </div>
  );
}
