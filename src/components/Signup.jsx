import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Signup.module.css';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });

  const requiredFields = ['fullName', 'phoneNumber', 'email', 'password'];
  const isFormValid = requiredFields.every((field) => formData[field].trim() !== '');

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/account-settings');
    }
  };

  return (
    <div className={styles.parent}>
      <div className={styles.main}>
        <div className={styles.header}>
          <h1>
            Create your <br /> PopX account
          </h1>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label htmlFor="fullName">
              Full Name<span className={styles.required}>*</span>
            </label>
            <input
              id="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange('fullName')}
            />
          </div>

          <div className={styles.inputBox}>
            <label htmlFor="phoneNumber">
              Phone number<span className={styles.required}>*</span>
            </label>
            <input
              id="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange('phoneNumber')}
            />
          </div>

          <div className={styles.inputBox}>
            <label htmlFor="email">
              Email address<span className={styles.required}>*</span>
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
            />
          </div>

          <div className={styles.inputBox}>
            <label htmlFor="password">
              Password<span className={styles.required}>*</span>
            </label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange('password')}
            />
          </div>

          <div className={styles.inputBox}>
            <label htmlFor="companyName">Company name</label>
            <input
              id="companyName"
              type="text"
              value={formData.companyName}
              onChange={handleChange('companyName')}
            />
          </div>

          <div className={styles.radioGroup}>
            <span className={styles.radioLabel}>
              Are you an Agency?<span className={styles.required}>*</span>
            </span>

            <div className={styles.radioOptions}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange('isAgency')}
                />
                Yes
              </label>

              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange('isAgency')}
                />
                No
              </label>
            </div>
          </div>

          <button type="submit" className={styles.btn1} disabled={!isFormValid}>
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
