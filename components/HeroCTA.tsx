import styles from "./HeroCTA.module.css";

export default function HeroCTA() {
  return (
    <div className={styles.wrapper}>

      <p className={styles.subtitle}>
        Millions of companies of all sizes use Stripe to accept payments,
        grow revenue, and manage their businesses online.
      </p>

      <div className={styles.actions}>
        <button className={styles.primary}>
          Start now 
        </button>

        <button className={styles.secondary}>
          Contact sales
        </button>
      </div>

    </div>
  );
}