import styles from "../page.module.css";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Partner With Us</h1>
          <p className={styles.subtitle}>
            Ready to scale your operations with elite global talent? Contact our team today to schedule a strategic consultation.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={`container ${styles.twoColumn}`}>
          <div>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.paragraph}>
              Whether you need to build a dedicated offshore team or completely outsource your customer support operations, Arclyn Global Solutions is ready to deliver. 
            </p>
            <p className={styles.paragraph}>
              Reach out via phone, email, or visit our headquarters to discuss your specific industry requirements.
            </p>
            
            <ul className={styles.list} style={{ marginTop: '40px' }}>
              <li><Mail size={24} className={styles.icon} /> <strong>Email:</strong> contact@arclyn.com</li>
              <li><Phone size={24} className={styles.icon} /> <strong>Phone:</strong> +1 (800) 123-4567</li>
              <li><MapPin size={24} className={styles.icon} /> <strong>HQ:</strong> Global Headquarters, Business District, New York, NY</li>
            </ul>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Send us a Message</h3>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Full Name</label>
                <input type="text" placeholder="John Doe" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Corporate Email</label>
                <input type="email" placeholder="john@company.com" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Message</label>
                <textarea rows={4} placeholder="How can we help scale your business?" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e5e7eb', resize: 'vertical' }}></textarea>
              </div>
              <button type="button" style={{ backgroundColor: 'var(--color-primary-red)', color: 'white', padding: '16px', borderRadius: '8px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
