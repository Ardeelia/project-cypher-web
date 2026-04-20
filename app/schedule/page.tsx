import styles from './schedule.module.css';
import Card from '../components/Card';

const meetings = [
  { id: 1, date: '2026-04-22', time: '14:00 UTC', topic: 'Zero-Knowledge Proofs Integration', status: 'Upcoming' },
  { id: 2, date: '2026-04-25', time: '16:00 UTC', topic: 'Algorithm Review Sync', status: 'Upcoming' },
  { id: 3, date: '2026-04-18', time: '10:00 UTC', topic: 'Initial Threat Modeling', status: 'Completed' },
];

const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
const startDayOffset = 3; // Let's assume month starts on Wednesday

export default function Schedule() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Meeting <span className="gradient-text">Schedule</span></h1>
        <p className={styles.subtitle}>Coordinate encrypted voice syncs and review milestones.</p>
      </header>

      <div className={styles.content}>
        <div className={styles.calendarSection}>
          <Card className={styles.calendarCard}>
            <div className={styles.calendarHeader}>
              <button className={styles.navBtn}>&lt;</button>
              <h2 className={styles.monthTitle}>April 2026</h2>
              <button className={styles.navBtn}>&gt;</button>
            </div>
            <div className={styles.calendarGrid}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className={styles.dayName}>{day}</div>
              ))}
              {Array.from({ length: startDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} className={styles.calendarDayEmpty}></div>
              ))}
              {daysInMonth.map(day => {
                const isMeeting = [18, 22, 25].includes(day);
                const isToday = day === 20;
                return (
                  <div key={day} className={`${styles.calendarDay} ${isToday ? styles.today : ''} ${isMeeting ? styles.hasMeeting : ''}`}>
                    <span className={styles.dayNumber}>{day}</span>
                    {isMeeting && <div className={styles.meetingDot}></div>}
                  </div>
                );
              })}
            </div>
          </Card>
          
          <div className={styles.list}>
            {meetings.map(meet => (
              <Card key={meet.id} className={styles.meetingCard}>
                <div className={styles.meetInfo}>
                  <div className={styles.dateBox}>
                    <span className={styles.date}>{meet.date}</span>
                    <span className={styles.time}>{meet.time}</span>
                  </div>
                  <div className={styles.details}>
                    <h3 className={styles.topic}>{meet.topic}</h3>
                    <span className={`${styles.status} ${styles[meet.status.toLowerCase()]}`}>
                      {meet.status}
                    </span>
                  </div>
                </div>
                <div className={styles.actions}>
                  <button className={styles.joinBtn} disabled={meet.status === 'Completed'}>
                    {meet.status === 'Completed' ? 'View Logs' : 'Join Channel'}
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className={styles.formSection}>
          <Card className={styles.formCard}>
            <h2 className={styles.formTitle}>Propose New Sync</h2>
            <form className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Topic</label>
                <input type="text" placeholder="e.g. End-to-end testing" />
              </div>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Date</label>
                  <input type="date" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Time (UTC)</label>
                  <input type="time" />
                </div>
              </div>
              <button type="button" className={styles.submitBtn}>Generate Invite Link</button>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
