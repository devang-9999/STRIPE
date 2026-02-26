import styles from "./Navbar.module.css";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>

        <div className={styles.left}>
          <Link href="/" className={styles.logo}>
            stripe
          </Link>

          <div className={styles.links}>
            <button>Products ▾</button>
            <button>Solutions ▾</button>
            <button>Developers ▾</button>
            <button>Resources ▾</button>
            <Link href="#">Pricing</Link>
          </div>
        </div>

        <div className={styles.right}>
          <Link href="#" className={styles.signin}>
            Sign in
          </Link>

          <Link href="#" className={styles.cta}>
            Contact sales →
          </Link>
        </div>

      </nav>
    </header>
  );
}