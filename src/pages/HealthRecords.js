import React from 'react';
import './HealthRecords.css';

const recordCategories = [
  {
    id: 1,
    title: 'X-Rays and MRIs',
    description: 'Link to the DataBase',
    type: 'xray',
    bgColor: '#e3f2fd',
    color: '#2196F3'
  },
  {
    id: 2,
    title: 'Blood Reports',
    description: 'Link to the DataBase',
    type: 'blood',
    bgColor: '#fff3e0',
    color: '#FF9800'
  },
  {
    id: 3,
    title: 'Body Scans',
    description: 'Link to the DataBase',
    type: 'scan',
    bgColor: '#e1f5fe',
    color: '#03A9F4'
  }
];


const XRaySVG = ({ stroke }) => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="30" r="15" stroke={stroke} strokeWidth="2" />
    <circle cx="30" cy="60" r="12" stroke={stroke} strokeWidth="2" />
    <circle cx="70" cy="60" r="12" stroke={stroke} strokeWidth="2" />
    <circle cx="50" cy="80" r="8" stroke={stroke} strokeWidth="2" />
    <rect x="20" y="15" width="60" height="70" stroke={stroke} strokeWidth="1.5" rx="5" />
  </svg>
);

const BloodSVG = ({ stroke }) => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
    <rect x="25" y="20" width="15" height="50" stroke={stroke} strokeWidth="2" rx="2" />
    <rect x="45" y="30" width="15" height="40" stroke={stroke} strokeWidth="2" rx="2" />
    <rect x="65" y="25" width="15" height="45" stroke={stroke} strokeWidth="2" rx="2" />
    <line x1="20" y1="75" x2="85" y2="75" stroke={stroke} strokeWidth="2" />
    <circle cx="30" cy="15" r="3" fill={stroke} />
    <circle cx="50" cy="25" r="3" fill={stroke} />
    <circle cx="72" cy="18" r="3" fill={stroke} />
  </svg>
);

const ScanSVG = ({ stroke }) => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
    <path d="M30 30 L50 50 L30 70 M70 30 L50 50 L70 70" stroke={stroke} strokeWidth="2" />
    <circle cx="50" cy="50" r="25" stroke={stroke} strokeWidth="2" />
    <circle cx="50" cy="50" r="15" stroke={stroke} strokeWidth="2" />
    <line x1="50" y1="20" x2="50" y2="25" stroke={stroke} strokeWidth="2" />
    <line x1="50" y1="75" x2="50" y2="80" stroke={stroke} strokeWidth="2" />
    <line x1="20" y1="50" x2="25" y2="50" stroke={stroke} strokeWidth="2" />
    <line x1="75" y1="50" x2="80" y2="50" stroke={stroke} strokeWidth="2" />
  </svg>
);

const SVGIcon = ({ type, stroke }) => {
  switch (type) {
    case 'xray': return <XRaySVG stroke={stroke} />;
    case 'blood': return <BloodSVG stroke={stroke} />;
    case 'scan': return <ScanSVG stroke={stroke} />;
    default: return null;
  }
};


const RecordCard = ({ item }) => (
  <div className="record-card">
    <div className={`record-image ${item.type}`} style={{ backgroundColor: item.bgColor }}>
      <SVGIcon type={item.type} stroke={item.color} /> {/* Uses refactorings 2 & 3 */}
    </div>

    <div className="record-content">
      <h3 className="record-title">{item.title}</h3>
      <p className="record-description">{item.description}</p>
    </div>
  </div>
);


const HealthRecords = () => {
  return (
    <div className="medical-records-app">

      <main className="main-container">
        <section className="welcome-section">
          <h1 className="welcome-title">Welcome Yashada!</h1>
          <p className="welcome-subtitle">Access Your Medical Records Here</p>
        </section>

        <section className="records-grid">
          {recordCategories.map((category) => (
            <RecordCard key={category.id} item={category} />
          ))}
        </section>
      </main>

      <footer className="footer">
        <div className="social-icons">
          {/* Keeping your original footer unchanged */}
        </div>
      </footer>

    </div>
  );
};

export default HealthRecords;
