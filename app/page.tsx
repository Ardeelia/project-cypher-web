import styles from './page.module.css';
import Card from './components/Card';
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className="gradient-text">Project</span> Cypher
        </h1>
        <p className={styles.subtitle}>
          Secure collaboration platform for our Cryptography final project. 
          Manage members, schedule protocol design syncs, and share encrypted payloads.
        </p>
      </header>

      <div className={styles.grid}>
        <Link href="/members" className={styles.cardLink}>
          <Card title="Team Members" className={styles.dashboardCard}>
            <p>View the project roster, roles, and contact keys.</p>
            <div className={styles.cardAction}>View Directory &rarr;</div>
          </Card>
        </Link>

        <Link href="/schedule" className={styles.cardLink}>
          <Card title="Meeting Schedule" className={styles.dashboardCard}>
            <p>Upcoming syncs and protocol review sessions.</p>
            <div className={styles.cardAction}>View Calendar &rarr;</div>
          </Card>
        </Link>

        <Link href="/files" className={styles.cardLink}>
          <Card title="Secure Vault" className={styles.dashboardCard}>
            <p>Access and upload project deliverables, reports, and code.</p>
            <div className={styles.cardAction}>Access Files &rarr;</div>
          </Card>
        </Link>

        <div className={styles.cardLink}>
          <Card title="System Status" className={styles.dashboardCard}>
            <div className={styles.statusBox}>
              <div className={styles.statusRow}>
                <span className="mono">Encryption:</span>
                <span className={styles.statusOk}>AES-256 Active</span>
              </div>
              <div className={styles.statusRow}>
                <span className="mono">Network:</span>
                <span className={styles.statusOk}>Connected</span>
              </div>
              <div className={styles.statusRow}>
                <span className="mono">Keys:</span>
                <span className={styles.statusOk}>Synced</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      <div className={styles.cryptoDecoration}>
        <div className={styles.binaryLine}>01000011 01110010 01111001 01110000 01110100 01101111</div>
      </div>
    </main>
  );
}
