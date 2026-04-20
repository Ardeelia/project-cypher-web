import styles from './files.module.css';
import Card from '../components/Card';

const folders = [
  { id: 1, name: 'Protocol Specs', count: 4, icon: '📁', color: 'blue' },
  { id: 2, name: 'Audit Reports', count: 2, icon: '🛡️', color: 'green' },
  { id: 3, name: 'Zero-Knowledge', count: 7, icon: '🧠', color: 'purple' },
  { id: 4, name: 'Source Code', count: 12, icon: '⌨️', color: 'gray' },
];

const files = [
  { id: 1, name: 'threat_model_v2.pdf', size: '2.4 MB', type: 'document', uploader: 'Alice', date: '2026-04-18', folder: 'Audit Reports' },
  { id: 2, name: 'zk_proof_draft.tex', size: '45 KB', type: 'code', uploader: 'Bob', date: '2026-04-19', folder: 'Zero-Knowledge' },
  { id: 3, name: 'encryption_benchmarks.csv', size: '1.2 MB', type: 'data', uploader: 'Charlie', date: '2026-04-20', folder: 'Protocol Specs' },
  { id: 4, name: 'main_circuit.circom', size: '8 KB', type: 'code', uploader: 'Alice', date: '2026-04-20', folder: 'Source Code' },
];

export default function Files() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Secure <span className="gradient-text">Vault</span></h1>
        <p className={styles.subtitle}>End-to-end encrypted file sharing and protocol specifications.</p>
      </header>

      <div className={styles.content}>
        <div className={styles.topSection}>
          <div className={styles.foldersArea}>
            <h2 className={styles.sectionTitle}>Vault Directories</h2>
            <div className={styles.folderGrid}>
              {folders.map(folder => (
                <Card key={folder.id} className={`${styles.folderCard} ${styles[`folder-${folder.color}`]}`}>
                  <div className={styles.folderIcon}>{folder.icon}</div>
                  <div className={styles.folderDetails}>
                    <h3>{folder.name}</h3>
                    <span>{folder.count} files</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          
          <div className={styles.uploadArea}>
            <h2 className={styles.sectionTitle}>New Payload</h2>
            <Card className={styles.uploadCard}>
              <div className={styles.dropzone}>
                <div className={styles.uploadIcon}>&uarr;</div>
                <h3>Upload Encrypted Payload</h3>
                <p>Drag and drop files here</p>
                <button className={styles.uploadBtn}>Browse</button>
              </div>
            </Card>
          </div>
        </div>

        <div className={styles.fileList}>
          <div className={styles.fileListHeader}>
            <h2 className={styles.sectionTitle}>Recent Uploads</h2>
            <div className={styles.searchBox}>
              <input type="text" placeholder="Search decrypted index..." />
            </div>
          </div>
          
          {files.map(file => (
            <Card key={file.id} className={styles.fileRow}>
              <div className={styles.fileInfo}>
                <div className={styles.fileIcon} data-type={file.type}>
                  {file.type === 'document' ? '📄' : file.type === 'code' ? '💻' : '📊'}
                </div>
                <div className={styles.fileDetails}>
                  <h4 className={styles.fileName}>{file.name}</h4>
                  <div className={styles.fileMeta}>
                    <span className={styles.badge}>{file.folder}</span>
                    <span className={styles.dot}>&bull;</span>
                    <span>{file.size}</span>
                    <span className={styles.dot}>&bull;</span>
                    <span>By {file.uploader}</span>
                  </div>
                </div>
              </div>
              <div className={styles.fileActions}>
                <span className={styles.fileDate}>{file.date}</span>
                <button className={styles.downloadBtn}>Decrypt & Download</button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
