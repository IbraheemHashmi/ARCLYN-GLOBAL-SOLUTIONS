"use client";

import styles from "../page.module.css";
import Image from "next/image";
import Link from "next/link";
import { Headphones, Target, Database, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function BPOServicesPage() {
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
            Business Process Outsourcing
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Optimize operations, reduce overhead, and scale 24/7. We handle the heavy lifting of customer support, sales, and back-office so you can focus on core revenue.
          </motion.p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={`container ${styles.twoColumnReversed}`}>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.sectionTitle}>Scale Without the Stress</h2>
            <p className={styles.paragraph}>
              Managing support and back-office tasks internally drains your capital and distracts your leadership. Arclyn Global Solutions deploys state-of-the-art BPO centers to take over your most intensive processes.
            </p>
            <ul className={styles.list}>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>24/7 Global Coverage:</strong> Never miss a customer inquiry, regardless of timezone.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Enterprise Infrastructure:</strong> We provide the software, hardware, and management.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Immediate Scalability:</strong> Ramp up operations instantly during peak seasons.</span></li>
            </ul>
          </motion.div>
          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image src="/bpo_support_v2.jpg" alt="Corporate BPO Operations" fill style={{ objectFit: 'cover' }} />
          </motion.div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.statsBanner}>
            <div className={styles.statsGrid}>
              <div>
                <div className={styles.statValue}>99.9%</div>
                <div className={styles.statLabel}>Uptime & Reliability</div>
              </div>
              <div>
                <div className={styles.statValue}>40%+</div>
                <div className={styles.statLabel}>Average Operational Savings</div>
              </div>
              <div>
                <div className={styles.statValue}>24/7</div>
                <div className={styles.statLabel}>Omnichannel Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid3}>
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Headphones size={32} /></div>
              <h3 className={styles.cardTitle}>Omnichannel Customer Support</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                World-class agents handling technical support, billing inquiries, and tier-1/tier-2 ticketing across voice, chat, and email.
              </p>
            </motion.div>
            
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Target size={32} /></div>
              <h3 className={styles.cardTitle}>Sales & Lead Generation</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Aggressive outbound SDRs and appointment setters designed to fill your sales pipeline and accelerate your top-line revenue.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Database size={32} /></div>
              <h3 className={styles.cardTitle}>Back-Office & Data Processing</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Flawless execution of data entry, inventory management, bookkeeping, and highly repetitive administrative workflows.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2 className={styles.title} style={{ color: 'white', marginBottom: '16px' }}>Outsource for Growth</h2>
            <p className={styles.subtitle} style={{ color: '#d1d5db', marginBottom: '32px' }}>
              Stop letting operational bottlenecks slow you down. Let our elite BPO teams handle the execution.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Start Outsourcing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
