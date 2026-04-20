import styles from './members.module.css';
import Card from '../components/Card';

const members = [
  { id: 1, name: 'Alice Walker', role: 'Protocol Architect', pgp: '0x1A2B3C4D5E6F7G8H', status: 'Online' },
  { id: 2, name: 'Bob Smith', role: 'Cryptanalyst', pgp: '0x9H8G7F6E5D4C3B2A', status: 'Busy' },
  { id: 3, name: 'Charlie Davis', role: 'Backend Engineer', pgp: '0x5E6F7G8H1A2B3C4D', status: 'Offline' },
];

export default function Members() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Project <span className="gradient-text">Roster</span></h1>
        <p className={styles.subtitle}>Directory of all team members and their public keys for secure communication.</p>
      </header>

      <div className={styles.grid}>
        {members.map(member => (
          <Card key={member.id} className={styles.memberCard}>
            <div className={styles.cardHeader}>
              <div className={styles.avatarPlaceholder}>
                {member.name.charAt(0)}
              </div>
              <div className={styles.statusIndicator} data-status={member.status.toLowerCase()} title={member.status}></div>
            </div>
            
            <h2 className={styles.memberName}>{member.name}</h2>
            <p className={styles.memberRole}>{member.role}</p>
            
            <div className={styles.pgpBox}>
              <span className={styles.pgpLabel}>PGP Key:</span>
              <span className={`mono ${styles.pgpKey}`}>{member.pgp}</span>
            </div>
            
            <button className={styles.messageBtn}>Initiate Handshake</button>
          </Card>
        ))}
      </div>
    </main>
  );
}
