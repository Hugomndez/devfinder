import styles from './profile-card.module.css';

const ProfileCardSkeleton = () => (
  <section className={styles.section}>
    <div
      className={styles.avatar}
      style={{
        backgroundColor: 'var(--background-color)',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}
    />
    <h1
      className={styles.name}
      style={{
        backgroundColor: 'var(--background-color)',
        borderRadius: '4px',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marginBottom: '5px',
        color: 'transparent',
      }}>
      &nbsp;
    </h1>
    <span
      className={styles.login}
      style={{
        backgroundColor: 'var(--background-color)',
        borderRadius: '4px',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        display: 'block',
        color: 'transparent',
      }}>
      &nbsp;
    </span>
    <span
      className={styles.date}
      style={{
        backgroundColor: 'var(--background-color)',
        borderRadius: '4px',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        display: 'block',
        color: 'transparent',
        marginBottom: '5px',
      }}>
      &nbsp;
    </span>
    <p
      className={styles.bio}
      style={{
        backgroundColor: 'var(--background-color)',
        borderRadius: '4px',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        margin: 0,
        color: 'transparent',
      }}>
      &nbsp;
    </p>
    <div
      className={styles.stats}
      style={{
        backgroundColor: 'var(--background-color)',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}>
      <p style={{ color: 'transparent' }}>
        Repos<span>&nbsp;</span>
      </p>
      <p style={{ color: 'transparent' }}>
        Followers<span>&nbsp;</span>
      </p>
      <p style={{ color: 'transparent' }}>
        Following<span>&nbsp;</span>
      </p>
    </div>
    <div className={styles.social}>
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          style={{
            backgroundColor: 'var(--background-color)',
            borderRadius: '4px',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            color: 'transparent',
          }}>
          &nbsp;
        </div>
      ))}
    </div>
    <style>{`
      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }
    `}</style>
  </section>
);

export default ProfileCardSkeleton;
