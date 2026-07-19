"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./ServicesOverview.module.css";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ServicesOverview() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Our Expertise</span>
          <h2 className={styles.title}>Comprehensive Corporate Solutions</h2>
        </div>

        <div className={styles.grid}>
          <motion.div 
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.imageWrapper}>
              <Image src="/hr_recruitment.jpg" alt="HR Solutions" fill style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h3 className={styles.cardTitle}>Global HR Solutions</h3>
              <p className={styles.cardDesc}>
                Build and scale dedicated, high-performing teams with our end-to-end recruitment and workforce management services.
              </p>
              <div className={styles.featureList}>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> Executive Search & Recruitment</div>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> Dedicated Remote Teams</div>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> Payroll & Compliance</div>
              </div>
              <Link href="/hr-solutions" className={styles.cardLink}>
                Explore HR Solutions <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.imageWrapper}>
              <Image src="/bpo_support_v2.jpg" alt="BPO Services" fill style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h3 className={styles.cardTitle}>Business Process Outsourcing</h3>
              <p className={styles.cardDesc}>
                Optimize your operations with our elite outsourcing models. We handle the heavy lifting so you can focus on growth.
              </p>
              <div className={styles.featureList}>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> 24/7 Customer Support</div>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> Sales & Lead Generation</div>
                <div className={styles.featureItem}><CheckCircle2 className={styles.featureIcon} size={20} /> Back-Office Operations</div>
              </div>
              <Link href="/bpo-services" className={styles.cardLink}>
                Explore BPO Services <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
