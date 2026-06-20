import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>SISTECH CAFE</h1>
      <p className={styles.subtitle}>Local Coffee brewed by Extraordinary Women in Indonesia</p>
      <Link href="/menu" className={styles.btn}>See our Menu</Link>
    </section>
  );
}