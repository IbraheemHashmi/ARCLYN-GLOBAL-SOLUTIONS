import Link from "next/link";
import styles from "./Footer.module.css";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container`}>
        <div className={styles.footerGrid}>
          <div>
            <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700 }}>Arclyn Global Solutions</h2>
            <p className={styles.brandDescription}>
              A premier HR and business process outsourcing partner. We help businesses across all industries build dedicated teams and manage essential operations globally.
            </p>
          </div>
          
          <div>
            <h3 className={styles.columnHeading}>Company</h3>
            <div className={styles.linkList}>
              <Link href="/about">About Us</Link>
              <Link href="/careers">Careers</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className={styles.columnHeading}>Services</h3>
            <div className={styles.linkList}>
              <Link href="/hr-solutions">HR Solutions</Link>
              <Link href="/bpo-services">BPO Services</Link>
              <Link href="/industries">Industries</Link>
            </div>
          </div>

          <div>
            <h3 className={styles.columnHeading}>Contact</h3>
            <div className={styles.linkList}>
              <div className={styles.contactItem}>
                <Mail className={styles.contactIcon} size={18} />
                <span>contact@arclyn.com</span>
              </div>
              <div className={styles.contactItem}>
                <Phone className={styles.contactIcon} size={18} />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={18} />
                <span>Global Headquarters, Business District, New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>© {year} Arclyn Global Solutions. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
