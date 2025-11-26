import React from 'react';
import './Dashboard.css';

/* =========================================================
   ✅ Refactoring #1 — Reusable FeatureCard Component
   ========================================================= */
const FeatureCard = ({ title, onClick }) => (
  <div className="feature-card" onClick={onClick}>
    <h4>{title}</h4>
  </div>
);

/* =========================================================
   ✅ Refactoring #4 — Extracted Hero Component
   ========================================================= */
const Hero = () => (
  <section className="hero">
    <div className="hero-overlay">
      <h1 className="hero-title">HealthCare Appointment Care</h1>
      <p className="hero-subtitle">Connecting Healthy Environment</p>
    </div>
  </section>
);

const Dashboard = ({ setCurrentPage }) => {

  /* =========================================================
     ✅ Refactoring #5 — Named Click Handlers
     ========================================================= */
  const goToBookAppointment = () => setCurrentPage("book-appointment");
  const goToHealthRecords = () => setCurrentPage("health-records");

  /* =========================================================
     ✅ Refactoring #3 — Features Array + Declarative Rendering
     ========================================================= */
  const features = [
    { title: "Book an Appointment", onClick: goToBookAppointment },
    { title: "Check Notifications", onClick: null },
    { title: "Access Medical Record", onClick: goToHealthRecords }
  ];

  return (
    <div className="app">

      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <main className="main-content">
        <h2 className="section-title">A little about us -</h2>

        <p className="description">
          No more phone tag with the clinic — our app lets you book, reschedule,
          and track your health in just a few taps. From appointment reminders
          to secure access to your medical records, everything you need is right
          at your fingertips.
        </p>

        <h3 className="features-title">Explore our features</h3>

        {/* =========================================================
            🔹 Feature Grid Using Refactored Components
           ========================================================= */}
        <div className="features-grid">
          {features.map((item, index) => (
            <FeatureCard
              key={index}
              title={item.title}
              onClick={item.onClick || undefined}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 MyHealth</p>
      </footer>
    </div>
  );
};

export default Dashboard;
