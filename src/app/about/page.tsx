"use client";

import styles from "../page.module.css";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className="container">
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            The Vanguard of Global Operations
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Arclyn Global Solutions is a premier HR and Business Process Outsourcing partner. We are dedicated to transforming the operational efficiency of ambitious organizations worldwide.
          </motion.p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={`container ${styles.twoColumn}`}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.paragraph}>
              At Arclyn Global Solutions, we believe that the foundation of any great business is its people and its processes. Our mission is to bridge the gap between rapidly growing organizations and top-tier global talent.
            </p>
            <p className={styles.paragraph}>
              By providing seamless outsourcing solutions and enterprise-grade recruitment, we allow our clients to eliminate operational bloat and focus entirely on what they do best: driving revenue and growth.
            </p>
            
            <h3 className={styles.sectionSubtitle} style={{ marginTop: '40px' }}>Our Core Pillars</h3>
            <ul className={styles.list}>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Uncompromising Excellence:</strong> We deliver premium quality in every interaction, every ticket, and every hire.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Total Transparency:</strong> Clear reporting, open communication, and trust at the executive level.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Extreme Agility:</strong> Rapidly adapting to your industry's unique demands and scaling with your peak seasons.</span></li>
            </ul>
          </motion.div>
          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image src="/team.jpg" alt="Arclyn Global Solutions Executive Team" fill style={{ objectFit: 'cover' }} />
          </motion.div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2 className={styles.title} style={{ color: 'white', marginBottom: '16px' }}>Ready to Transform Your Business?</h2>
            <p className={styles.subtitle} style={{ color: '#d1d5db', marginBottom: '32px' }}>
              Partner with Arclyn Global Solutions and unleash your organization's true potential.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Start the Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
