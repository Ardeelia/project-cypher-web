"use client";

import styles from './members.module.css';
import Card from '../components/Card';
import { useState, useEffect } from 'react';

interface Member {
  id: string;
  name: string;
  role: string;
  email: string;
  status: string;
}

const defaultMembers: Member[] = [
  { id: '1', name: 'Alice Walker', role: 'Protocol Architect', email: 'alice@cypher.dev', status: 'Online' },
  { id: '2', name: 'Bob Smith', role: 'Cryptanalyst', email: 'bob@cypher.dev', status: 'Busy' },
  { id: '3', name: 'Charlie Davis', role: 'Backend Engineer', email: 'charlie@cypher.dev', status: 'Offline' },
];

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newEmail, setNewEmail] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('cypher-members');
    if (saved) {
      setMembers(JSON.parse(saved));
    } else {
      setMembers(defaultMembers);
      localStorage.setItem('cypher-members', JSON.stringify(defaultMembers));
    }
  }, []);

  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem('cypher-members', JSON.stringify(members));
    }
  }, [members]);

  const addMember = () => {
    if (!newName.trim()) return;
    const member: Member = {
      id: Date.now().toString(),
      name: newName,
      role: newRole || 'Member',
      email: newEmail || '',
      status: 'Online',
    };
    setMembers(prev => [...prev, member]);
    setNewName('');
    setNewRole('');
    setNewEmail('');
    setShowForm(false);
  };

  const removeMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const cycleStatus = (id: string) => {
    const statusList = ['Online', 'Busy', 'Offline'];
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        const idx = statusList.indexOf(m.status);
        return { ...m, status: statusList[(idx + 1) % statusList.length] };
      }
      return m;
    }));
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Project <span className="gradient-text">Roster</span></h1>
        <p className={styles.subtitle}>Directory of all team members working on Project Cypher.</p>
      </header>

      <div className={styles.toolbar}>
        <span className={styles.memberCount}>{members.length} members</span>
        <button className={styles.addBtn} onClick={() => setShowForm(true)}>+ Add Member</button>
      </div>

      <div className={styles.grid}>
        {members.map(member => (
          <Card key={member.id} className={styles.memberCard}>
            <button className={styles.removeBtn} onClick={() => removeMember(member.id)} title="Remove member">✕</button>
            <div className={styles.cardHeader}>
              <div className={styles.avatarPlaceholder}>
                {member.name.charAt(0)}
              </div>
              <div
                className={styles.statusIndicator}
                data-status={member.status.toLowerCase()}
                title={`${member.status} — click to change`}
                onClick={() => cycleStatus(member.id)}
              ></div>
            </div>

            <h2 className={styles.memberName}>{member.name}</h2>
            <p className={styles.memberRole}>{member.role}</p>

            {member.email && (
              <div className={styles.emailBox}>
                <span className={styles.emailLabel}>Email</span>
                <span className={styles.emailValue}>{member.email}</span>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Add Member Modal */}
      {showForm && (
        <div className={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h3>Add Team Member</h3>
            <div className={styles.modalField}>
              <label>Name</label>
              <input type="text" placeholder="e.g. Eve Johnson" value={newName} onChange={e => setNewName(e.target.value)} />
            </div>
            <div className={styles.modalField}>
              <label>Role</label>
              <input type="text" placeholder="e.g. Security Researcher" value={newRole} onChange={e => setNewRole(e.target.value)} />
            </div>
            <div className={styles.modalField}>
              <label>Email</label>
              <input type="email" placeholder="e.g. eve@cypher.dev" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
              <button className={styles.confirmBtn} onClick={addMember}>Add Member</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
