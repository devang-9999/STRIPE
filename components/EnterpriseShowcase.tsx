"use client";

import Image from "next/image";
import styles from "./EnterpriseShowcase.module.css";

export default function EnterpriseShowcase({
  imagePath = "/enterprise-accordion-hertz.webp",
  badge = "H",
  company = "Hertz",
  title = "Hertz unifies commerce with Stripe.",
  buttonText = "Read the story",
}) {
  return (
    <section className={styles.wrapper}>
      
      <div className={styles.topSection}>
        <h2>
          Powering businesses of all sizes.{" "}
          <span>
            Run your business on a reliable platform that adapts to your needs.
          </span>
        </h2>
      </div>

      <div className={styles.enterpriseRow}>
        <div className={styles.left}>
          <h3>
            Transform your enterprise with agile financial infrastructure
          </h3>
          <button className={styles.primaryBtn}>
            Stripe for enterprises →
          </button>
        </div>

        <div className={styles.right}>
          <p>
            50% of Fortune 100 companies have used Stripe to grow their
            businesses — from expanding internationally to reimagining the
            customer experience.
          </p>
        </div>
      </div>

      <div className={styles.caseHeader}>
        <div className={styles.companyInfo}>
          <div className={styles.badge}>{badge}</div>
          <span>{title}</span>
          <span>{company}</span>
        </div>

        <button className={styles.secondaryBtn}>
          {buttonText} →
        </button>
      </div>

      <div className={styles.imageWrapper}>
        <Image
          src={imagePath}
          alt="Case Study"
          fill
          className={styles.image}
        />
      </div>

      <div className={styles.stats}>
        <span><strong>160</strong> countries</span>
        <span><strong>11K+</strong> locations globally</span>
        <span>
          Products used Payments, Terminal, Connect, Radar and Stripe Sigma
        </span>
      </div>

    </section>
  );
}