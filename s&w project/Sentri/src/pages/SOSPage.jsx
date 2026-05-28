import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './SOSPage.css';

export default function SOSPage() {
  const navigate = useNavigate();
  const [activated, setActivated] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleActivate = () => {
    setActivated(true);
    setTimeout(() => {
      setConfirmed(true);
    }, 800);
  };

  return (
    <main className="sos-page">
      <div className="sos-page__overlay" />

      <button className="sos-page__back" onClick={() => navigate(-1)} aria-label="Go back">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      </button>

      {!confirmed ? (
        <motion.div
          className="sos-page__content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sos-page__pulse-container">
            <div className="sos-page__ring sos-page__ring--1" />
            <div className="sos-page__ring sos-page__ring--2" />
            <div className="sos-page__ring sos-page__ring--3" />

            <motion.button
              className={`sos-page__button ${activated ? 'sos-page__button--pressed' : ''}`}
              onClick={handleActivate}
              whileTap={{ scale: 0.95 }}
              disabled={activated}
            >
              <span className="sos-page__button-text syne-bold">SOS</span>
            </motion.button>
          </div>

          <h1 className="sos-page__title">Emergency Alert</h1>
          <p className="sos-page__desc">
            Press the SOS button to alert all nearby law enforcement officers immediately.
            Use only in genuine emergencies.
          </p>

          <div className="sos-page__address">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Detecting your location...</span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="sos-page__confirmed"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        >
          <div className="sos-page__confirmed-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>

          <h1 className="sos-page__title" style={{ color: 'white' }}>Help is on the way</h1>
          <p className="sos-page__desc" style={{ color: 'rgba(255,255,255,0.7)' }}>
            All officers within 10km have been notified. Stay in a safe location.
          </p>

          <div className="sos-page__id">
            <span>Emergency ID: SOS-2026-K8M2</span>
          </div>

          <button
            className="btn btn--outline-light btn--lg"
            onClick={() => { setActivated(false); setConfirmed(false); }}
            style={{ marginTop: '24px' }}
          >
            Cancel Alert
          </button>
        </motion.div>
      )}
    </main>
  );
}
