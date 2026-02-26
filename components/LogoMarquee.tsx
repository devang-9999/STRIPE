import styles from "./LogoMarquee.module.css";
import Image from "next/image";

const logos = [
  "coinbase.webp",
  "google.png",
  "mindbody.jpeg",
  "openai.jpeg",
  "shopify.webp",
  "woo.png",
  "vercel.png",
];

export default function LogoMarquee() {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {[...logos, ...logos].map((logo, index) => (
          <div className={styles.logo} key={index}>
            <Image
              src={`/logos/${logo}`}   
              alt={logo}
              width={120}
              height={40}
            />
          </div>
        ))}
      </div>
    </div>
  );
}