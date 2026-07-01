import React from 'react';
import styles from './AccountSettings.module.css';

const AccountSettings = () => {
  return (
    <div className={styles.parent}>
      <div className={styles.main}>
        <div className={styles.topBar}>
          <h2>Account Settings</h2>
        </div>

        <div className={styles.body}>
          <div className={styles.profileRow}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>
                <img src="../assets/profile.jpg" alt="" />
              </div>
              <span className={styles.cameraIcon}>&#128247;</span>
            </div>

            <div className={styles.profileInfo}>
              <h3>Marry Doe</h3>
              <p>Marry@Gmail.Com</p>
            </div>
          </div>

          <p className={styles.bio}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>

          <div className={styles.divider}></div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
