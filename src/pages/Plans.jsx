import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Plans.css';

// Initial pricing configuration (This can be moved to a backend later)
const PRICING_CONFIG = {
  cctv: {
    basePrice: 2500, // Installation fee
    pricePerCamera: 1800,
    options: ["Full HD", "Night Vision", "Mobile Alerts"]
  },
  audio: {
    dailyRate: 1500,
    maxRentalDays: 15,
    discountThreshold: 7,
    weeklyDiscount: 0.15, // 15% discount for 7+ days
    options: ["Operator Included", "Extra Subwoofer", "Wireless Mics"]
  },
  repair: {
    baseServiceCharge: 500,
    difficultyMultiplier: {
      easy: 1,
      medium: 1.5,
      hard: 2.5
    }
  }
};

const Plans = () => {
  const [activeTab, setActiveTab] = useState('cctv');
  
  // CCTV State
  const [cameraCount, setCameraCount] = useState(2);
  
  // Audio State
  const [rentalDays, setRentalDays] = useState(1);
  
  // Repair State
  const [difficulty, setDifficulty] = useState('medium');

  // Calculations
  const totalPrice = useMemo(() => {
    switch (activeTab) {
      case 'cctv':
        return PRICING_CONFIG.cctv.basePrice + (cameraCount * PRICING_CONFIG.cctv.pricePerCamera);
      case 'audio':
        const rawPrice = rentalDays * PRICING_CONFIG.audio.dailyRate;
        return rentalDays >= PRICING_CONFIG.audio.discountThreshold ? rawPrice * (1 - PRICING_CONFIG.audio.weeklyDiscount) : rawPrice;
      case 'repair':
        return PRICING_CONFIG.repair.baseServiceCharge * PRICING_CONFIG.repair.difficultyMultiplier[difficulty];
      default:
        return 0;
    }
  }, [activeTab, cameraCount, rentalDays, difficulty]);

  return (
    <div className="plans-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Dynamic Pricing Estimator
          </motion.h1>
          <p>Get a real-time estimate based on your specific requirements.</p>
        </div>
      </div>

      <div className="container estimator-container">
        <div className="estimator-tabs">
          <button 
            className={activeTab === 'cctv' ? 'active' : ''} 
            onClick={() => setActiveTab('cctv')}
          >
            🎥 CCTV Setup
          </button>
          <button 
            className={activeTab === 'audio' ? 'active' : ''} 
            onClick={() => setActiveTab('audio')}
          >
            🔊 Audio Rental
          </button>
          <button 
            className={activeTab === 'repair' ? 'active' : ''} 
            onClick={() => setActiveTab('repair')}
          >
            🛠️ IT Repair
          </button>
        </div>

        <div className="estimator-card">
          <div className="estimator-content">
            <AnimatePresence mode="wait">
              {activeTab === 'cctv' && (
                <motion.div 
                  key="cctv"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3>Configure CCTV Installation</h3>
                  <div className="input-group">
                    <label>Number of Cameras: {cameraCount}</label>
                    <input 
                      type="range" 
                      min="1" 
                      max="32" 
                      value={cameraCount} 
                      onChange={(e) => setCameraCount(parseInt(e.target.value))}
                    />
                  </div>
                  <ul className="config-list">
                    {PRICING_CONFIG.cctv.options.map(opt => <li key={opt}>✓ {opt}</li>)}
                  </ul>
                </motion.div>
              )}

              {activeTab === 'audio' && (
                <motion.div 
                  key="audio"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3>Audio Rental Duration</h3>
                  <div className="input-group">
                    <label>Rental Days: {rentalDays}</label>
                    <div className="days-selector">
                      {[...Array(15)].map((_, i) => {
                        const day = i + 1;
                        const isDiscounted = day >= PRICING_CONFIG.audio.discountThreshold;
                        return (
                          <button 
                            key={day}
                            className={`${rentalDays === day ? 'active' : ''} ${isDiscounted ? 'discounted' : ''}`}
                            onClick={() => setRentalDays(day)}
                          >
                            {day}
                            {isDiscounted && <span className="save-tag">SAVE</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="hint">* 15% discount applied for 7 days or more!</p>
                </motion.div>
              )}

              {activeTab === 'repair' && (
                <motion.div 
                  key="repair"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3>Repair Estimation</h3>
                  <div className="input-group">
                    <label htmlFor='repair-difficulty-level'>Select Issue Difficulty:</label>
                    <select id='repair-difficulty-level' value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                      <option value="easy">Minor Software/Part Fix</option>
                      <option value="medium">General Hardware Repair</option>
                      <option value="hard">Major Chip-level Repair</option>
                    </select>
                  </div>
                  <p className="hint">* Final price may vary after physical inspection.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="estimator-summary">
            <div className="total-box">
              <span>Estimated Total</span>
              <h2>₹{Math.round(totalPrice).toLocaleString('en-IN')}</h2>
            </div>
            <p>Ready to proceed with this estimate?</p>
            <Link to='/contact'><button className="btn-primary">Proceed to Booking</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
