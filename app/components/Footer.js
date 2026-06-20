import styles from "./Footer.module.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.icons}>
        <Image src="/instagram.png" alt="Instagram" width={24} height={24} />
        <Image src="/twitter.png" alt="Twitter" width={24} height={24} />
        <Image src="/whatsapp.png" alt="WhatsApp" width={24} height={24} />
      </div>
      <p className={styles.text}>Made with Love by Nadia Aisyah Fazila</p>
    </footer>
  );
}