import Link from "next/link";
import styles from "./Navbar.module.css";
import Image from "next/image";

export function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ height: 48, width: 48, position: 'relative', flexShrink: 0 }}>
            <Image src="/logo.png" alt="Arclyn Emblem" fill style={{ objectFit: 'contain' }} priority />
          </div>
          <div style={{ height: 80, width: 220, position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Image src="/logo-alt1.png" alt="Arclyn Global Solutions Text Logo" fill style={{ objectFit: 'contain', objectPosition: 'left center', transform: 'scale(1.8)', transformOrigin: 'left center' }} priority />
          </div>
        </Link>
        <nav className={styles.navLinks}>
          <Link href="/hr-solutions" className={styles.link}>HR Solutions</Link>
          <Link href="/bpo-services" className={styles.link}>BPO Services</Link>
          <Link href="/industries" className={styles.link}>Industries</Link>
          <Link href="/about" className={styles.link}>About</Link>
          <Link href="/contact" className={styles.ctaButton}>Book Consultation</Link>
        </nav>
      </div>
    </header>
  );
}
