import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.parent}>
      <div className={styles.main}>
        <div className={styles.empty}></div>

        <div className={styles.heroSection}>
          <h1>Welcome to PopX</h1>
          <p>
            Lorem ipsum dolor, sit amet <br /> consectetur adipisicing elit.
          </p>

          <button className={styles.btn1} onClick={() => navigate('/signup')}>
            Create Account
          </button>

          <button className={styles.btn2} onClick={() => navigate('/login')}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
