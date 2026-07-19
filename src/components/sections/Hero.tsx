"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <Image
          src="/hero.jpg"
          alt="Arclyn Professionals"
          fill
          style={{ objectFit: "cover", objectPosition: "center right" }}
          priority
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1, rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: 'absolute', right: '-5%', top: '5%', width: '800px', height: '800px', zIndex: 1, pointerEvents: 'none' }}
        >
          <Image src="/logo.png" alt="Arclyn Emblem" fill style={{ objectFit: 'contain' }} priority />
        </motion.div>
      </div>
      
      <div className={`container ${styles.heroContent}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.badge}>Premier Global Partner</div>
          <h1 className={styles.title}>
            Smarter Teams.<br />
            <span>Stronger Operations.</span>
          </h1>
          <p className={styles.description}>
            Arclyn Global Solutions provides elite recruitment, workforce management, and business process outsourcing for ambitious organizations worldwide.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.primaryCta}>
              Book a Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/services" className={styles.secondaryCta}>
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
