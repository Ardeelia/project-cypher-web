"use client";

import styles from './Navbar.module.css';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <Link href="/" className={styles.logo}>
          <span className="gradient-text">Project</span> Cypher
        </Link>
      </div>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>Dashboard</Link>
        <Link href="/members" className={styles.link}>Members</Link>
        <Link href="/schedule" className={styles.link}>Schedule</Link>
        <Link href="/files" className={styles.link}>Vault</Link>
      </div>
      <div className={styles.actions}>
        <button onClick={toggleTheme} className={styles.themeBtn} aria-label="Toggle Theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className={styles.connectBtn}>Connect Wallet</button>
      </div>
    </nav>
  );
}
