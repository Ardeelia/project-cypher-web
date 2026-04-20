"use client";

import styles from './files.module.css';
import { useState, useEffect, useRef } from 'react';

interface FileItem {
  id: string;
  name: string;
  size: string;
  uploader: string;
  date: string;
  folder: string;
}

interface Folder {
  name: string;
  emoji: string;
  children?: Folder[];
}

const defaultFolders: Folder[] = [
  { name: 'All Files', emoji: '📋' },
  { name: 'Protocol Specs', emoji: '📁', children: [
    { name: 'Drafts', emoji: '📝' },
    { name: 'Final', emoji: '✅' },
  ]},
  { name: 'Audit Reports', emoji: '🛡️' },
  { name: 'Zero-Knowledge', emoji: '🧠' },
  { name: 'Source Code', emoji: '⌨️' },
];

const defaultFiles: FileItem[] = [
  { id: '1', name: 'threat_model_v2.pdf', size: '2.4 MB', uploader: 'Alice', date: '2026-04-18', folder: 'Audit Reports' },
  { id: '2', name: 'zk_proof_draft.tex', size: '45 KB', uploader: 'Bob', date: '2026-04-19', folder: 'Zero-Knowledge' },
  { id: '3', name: 'encryption_benchmarks.csv', size: '1.2 MB', uploader: 'Charlie', date: '2026-04-20', folder: 'Protocol Specs' },
  { id: '4', name: 'main_circuit.circom', size: '8 KB', uploader: 'Alice', date: '2026-04-20', folder: 'Source Code' },
  { id: '5', name: 'spec_v1_draft.md', size: '12 KB', uploader: 'Bob', date: '2026-04-17', folder: 'Drafts' },
];

function getFileEmoji(name: string) {
  if (name.endsWith('.pdf')) return '📄';
  if (name.endsWith('.tex') || name.endsWith('.md')) return '📝';
  if (name.endsWith('.csv')) return '📊';
  if (name.endsWith('.circom') || name.endsWith('.js') || name.endsWith('.ts')) return '💻';
  if (name.endsWith('.png') || name.endsWith('.jpg')) return '🖼️';
  return '📎';
}

export default function Files() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [activeFolder, setActiveFolder] = useState('All Files');
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['Protocol Specs']));
  const [showModal, setShowModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileUploader, setNewFileUploader] = useState('');
  const [newFileFolder, setNewFileFolder] = useState('Protocol Specs');
  const [searchQuery, setSearchQuery] = useState('');
  const [breadcrumb, setBreadcrumb] = useState<string[]>(['Vault']);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('vault-files');
    if (saved) {
      setFiles(JSON.parse(saved));
    } else {
      setFiles(defaultFiles);
      localStorage.setItem('vault-files', JSON.stringify(defaultFiles));
    }
  }, []);

  useEffect(() => {
    if (files.length > 0) {
      localStorage.setItem('vault-files', JSON.stringify(files));
    }
  }, [files]);

  const toggleFolder = (name: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const selectFolder = (name: string, parent?: string) => {
    setActiveFolder(name);
    if (parent) {
      setBreadcrumb(['Vault', parent, name]);
    } else {
      setBreadcrumb(name === 'All Files' ? ['Vault'] : ['Vault', name]);
    }
  };

  const filteredFiles = files.filter(f => {
    const matchesFolder = activeFolder === 'All Files' || f.folder === activeFolder;
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleAddFile = () => {
    if (!newFileName.trim()) return;
    const newFile: FileItem = {
      id: Date.now().toString(),
      name: newFileName,
      size: `${Math.floor(Math.random() * 500 + 10)} KB`,
      uploader: newFileUploader || 'You',
      date: new Date().toISOString().split('T')[0],
      folder: newFileFolder,
    };
    setFiles(prev => [newFile, ...prev]);
    setNewFileName('');
    setNewFileUploader('');
    setShowModal(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles) return;
    const newFiles: FileItem[] = Array.from(uploadedFiles).map(f => ({
      id: Date.now().toString() + Math.random(),
      name: f.name,
      size: f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : `${(f.size / 1024).toFixed(1)} KB`,
      uploader: 'You',
      date: new Date().toISOString().split('T')[0],
      folder: activeFolder === 'All Files' ? 'Protocol Specs' : activeFolder,
    }));
    setFiles(prev => [...newFiles, ...prev]);
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const renderFolder = (folder: Folder, parent?: string) => {
    const isActive = activeFolder === folder.name;
    const isExpanded = expandedFolders.has(folder.name);
    const hasChildren = folder.children && folder.children.length > 0;
    const indent = parent ? styles.nested : '';

    return (
      <div key={folder.name} className={indent}>
        <div
          className={`${styles.sidebarItem} ${isActive ? styles.sidebarItemActive : ''}`}
          onClick={() => {
            selectFolder(folder.name, parent);
            if (hasChildren) toggleFolder(folder.name);
          }}
        >
          {hasChildren && (
            <span className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ''}`}>›</span>
          )}
          {!hasChildren && <span className={styles.chevronSpacer}></span>}
          <span className={styles.folderEmoji}>{folder.emoji}</span>
          <span>{folder.name}</span>
        </div>
        {hasChildren && isExpanded && (
          <div className={styles.childrenContainer}>
            {folder.children!.map(child => renderFolder(child, folder.name))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <span>Vault</span>
        </div>
        <nav className={styles.sidebarNav}>
          {defaultFolders.map(f => renderFolder(f))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          {breadcrumb.map((crumb, i) => (
            <span key={i}>
              {i > 0 && <span className={styles.breadcrumbSep}>/</span>}
              <span className={i === breadcrumb.length - 1 ? styles.breadcrumbActive : styles.breadcrumbItem}>
                {crumb}
              </span>
            </span>
          ))}
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className={styles.toolbarActions}>
            <button className={styles.uploadBtnSmall} onClick={() => fileInputRef.current?.click()}>
              ↑ Upload
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
            <button className={styles.newBtn} onClick={() => setShowModal(true)}>
              + New
            </button>
          </div>
        </div>

        {/* Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Folder</th>
                <th>Size</th>
                <th>Uploaded by</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.length === 0 && (
                <tr>
                  <td colSpan={6} className={styles.emptyState}>
                    No files found. Click <strong>+ New</strong> or <strong>↑ Upload</strong> to add files.
                  </td>
                </tr>
              )}
              {filteredFiles.map(file => (
                <tr key={file.id} className={styles.tableRow}>
                  <td className={styles.fileNameCell}>
                    <span className={styles.fileEmoji}>{getFileEmoji(file.name)}</span>
                    {file.name}
                  </td>
                  <td><span className={styles.folderBadge}>{file.folder}</span></td>
                  <td className={styles.mutedCell}>{file.size}</td>
                  <td className={styles.mutedCell}>{file.uploader}</td>
                  <td className={styles.mutedCell}>{file.date}</td>
                  <td>
                    <button className={styles.deleteBtn} onClick={() => deleteFile(file.id)} title="Remove">✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h3>Add New File Entry</h3>
            <div className={styles.modalField}>
              <label>File Name</label>
              <input type="text" placeholder="e.g. report_final.pdf" value={newFileName} onChange={e => setNewFileName(e.target.value)} />
            </div>
            <div className={styles.modalField}>
              <label>Your Name</label>
              <input type="text" placeholder="e.g. Alice" value={newFileUploader} onChange={e => setNewFileUploader(e.target.value)} />
            </div>
            <div className={styles.modalField}>
              <label>Folder</label>
              <select value={newFileFolder} onChange={e => setNewFileFolder(e.target.value)}>
                <option>Protocol Specs</option>
                <option>Audit Reports</option>
                <option>Zero-Knowledge</option>
                <option>Source Code</option>
                <option>Drafts</option>
                <option>Final</option>
              </select>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button className={styles.confirmBtn} onClick={handleAddFile}>Add File</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
