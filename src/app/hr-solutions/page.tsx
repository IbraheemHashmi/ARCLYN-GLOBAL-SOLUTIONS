"use client";

import styles from "../page.module.css";
import Image from "next/image";
import Link from "next/link";
import { Users, Briefcase, FileSpreadsheet, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function HRSolutionsPage() {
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
            Elite Global HR Solutions
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Stop settling for average local talent. We build, manage, and scale dedicated, high-performing offshore teams for ambitious organizations worldwide.
          </motion.p>
        </div>
      </header>

      <section className={styles.sectionAlt}>
        <div className={`container ${styles.twoColumn}`}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.sectionTitle}>The Arclyn Advantage</h2>
            <p className={styles.paragraph}>
              Recruiting the right talent is the difference between stagnation and hyper-growth. At Arclyn Global Solutions, we bypass local talent shortages by giving you access to the top 1% of global professionals.
            </p>
            <ul className={styles.list}>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Reduce Overhead by 40-60%:</strong> Access premium talent at a fraction of local market costs.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Zero Compliance Risk:</strong> We handle all local taxes, benefits, and labor laws globally.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Unmatched Retention:</strong> We build dedicated teams that integrate directly into your company culture.</span></li>
            </ul>
          </motion.div>
          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image src="/hr_recruitment.jpg" alt="Executive HR Recruitment" fill style={{ objectFit: 'cover' }} />
          </motion.div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className={styles.sectionTitle}>Our HR Ecosystem</h2>
          </div>
          
          <div className={styles.grid3}>
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Users size={32} /></div>
              <h3 className={styles.cardTitle}>Executive Search & Recruitment</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                We proactively headhunt top-tier talent. Our rigorous vetting ensures you only interview candidates who perfectly align with your technical requirements.
              </p>
            </motion.div>
            
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Briefcase size={32} /></div>
              <h3 className={styles.cardTitle}>Dedicated Remote Teams</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Scale your operations effortlessly by building a dedicated offshore team. We provide the enterprise infrastructure; you manage the output.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><FileSpreadsheet size={32} /></div>
              <h3 className={styles.cardTitle}>Global Payroll & EOR</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Employ talent anywhere in the world without establishing a local entity. We manage local compliance, taxes, and seamless payroll execution.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2 className={styles.title} style={{ color: 'white', marginBottom: '16px' }}>Ready to Scale Your Team?</h2>
            <p className={styles.subtitle} style={{ color: '#d1d5db', marginBottom: '32px' }}>
              Schedule a strategic HR consultation today and discover how much you can save while upgrading your talent pool.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
