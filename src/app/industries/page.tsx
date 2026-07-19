"use client";

import styles from "../page.module.css";
import Image from "next/image";
import Link from "next/link";
import { Stethoscope, Landmark, ShoppingBag, Laptop, Truck, Building2, PhoneCall, Scale, Plane, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function IndustriesPage() {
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
            Specialized Industry Expertise
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We don't believe in one-size-fits-all. Arclyn deploys highly specialized, domain-expert teams tailored perfectly to the complex compliance and operational demands of your specific sector.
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
            <h2 className={styles.sectionTitle}>Global Domain Mastery</h2>
            <p className={styles.paragraph}>
              A healthcare provider needs HIPAA-certified billing specialists, while a FinTech startup needs fraud-detection experts. Arclyn solves this by sourcing and training talent specific to your industry's exact ecosystem.
            </p>
            <ul className={styles.list}>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Strict Compliance:</strong> Fully compliant with HIPAA, GDPR, SOC2, and PCI-DSS.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Rapid Training:</strong> We deploy training modules built entirely around your software stacks.</span></li>
              <li><CheckCircle2 size={24} className={styles.icon} /> <span><strong>Bespoke Solutions:</strong> From clinical data entry to complex SaaS tier-3 support.</span></li>
            </ul>
          </motion.div>
          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image src="/industries_global_v2.jpg" alt="Global Industry Operations" fill style={{ objectFit: 'cover' }} />
          </motion.div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className={styles.sectionTitle}>Sectors We Dominate</h2>
          </div>
          
          <div className={styles.grid3}>
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Stethoscope size={32} /></div>
              <h3 className={styles.cardTitle}>Healthcare & Medical</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                HIPAA-compliant teams managing medical billing, coding, patient scheduling, telehealth support, and administrative health records.
              </p>
            </motion.div>
            
            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Landmark size={32} /></div>
              <h3 className={styles.cardTitle}>Finance & FinTech</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Secure outsourcing for accounting, fraud detection, rapid customer inquiries, and highly sensitive financial data processing.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><ShoppingBag size={32} /></div>
              <h3 className={styles.cardTitle}>Retail & E-Commerce</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Scalable support for peak holiday seasons, handling order tracking, returns processing, and 24/7 omnichannel customer inquiries.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.cardIcon}><Laptop size={32} /></div>
              <h3 className={styles.cardTitle}>Technology & SaaS</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Technical tier 1/2/3 support, software QA testing, and dedicated SDRs to help software companies scale rapidly without bloat.
              </p>
            </motion.div>
            
            <motion.div className={styles.card} whileHover={{ y: -4 }}>
              <div className={styles.cardIcon}><Truck size={32} /></div>
              <h3 className={styles.cardTitle}>Logistics & Supply Chain</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Fleet tracking support, dispatch coordination, and supply chain data entry to keep your global physical operations moving seamlessly.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -4 }}>
              <div className={styles.cardIcon}><Building2 size={32} /></div>
              <h3 className={styles.cardTitle}>Real Estate & Property</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Virtual assistants managing tenant inquiries, lease processing, property listings, and back-office accounting for massive portfolios.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -4 }}>
              <div className={styles.cardIcon}><PhoneCall size={32} /></div>
              <h3 className={styles.cardTitle}>Telecommunications</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                High-volume omnichannel support handling billing disputes, technical troubleshooting, and massive customer retention campaigns.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -4 }}>
              <div className={styles.cardIcon}><Scale size={32} /></div>
              <h3 className={styles.cardTitle}>Legal & Compliance</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                Paralegal support, meticulous contract data entry, and highly secure document processing for massive corporate law firms.
              </p>
            </motion.div>

            <motion.div className={styles.card} whileHover={{ y: -4 }}>
              <div className={styles.cardIcon}><Plane size={32} /></div>
              <h3 className={styles.cardTitle}>Travel & Hospitality</h3>
              <p className={styles.paragraph} style={{ fontSize: '1rem', marginBottom: 0 }}>
                24/7 multi-lingual booking agents, itinerary management, and rapid crisis resolution for global airlines and hotel chains.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2 className={styles.title} style={{ color: 'white', marginBottom: '16px' }}>Need a Specialized Team?</h2>
            <p className={styles.subtitle} style={{ color: '#d1d5db', marginBottom: '32px' }}>
              Speak directly with an industry specialist at Arclyn to discuss your exact domain requirements.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Discuss Your Industry Needs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
