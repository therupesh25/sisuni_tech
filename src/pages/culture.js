import React from 'react';
import './Culture.css';

const Culture = () => {
  return (
    <div className="culture-page-container">
      {/* Hero Section */}
      <section className="culture-hero-section">
        <h1 className="culture-hero-title">Our Culture at Sisuni Technologies</h1>
        <p className="culture-hero-subtitle">
          Innovation, collaboration, and integrity — empowering our team to create and thrive.
        </p>
      </section>

      {/* Our Values */}
      <section className="culture-values-section">
        <h2 className="culture-section-title">Our Core Values</h2>
        <div className="culture-values-grid">
          {[
            { title: "Innovation", desc: "Constantly seeking new ways to solve problems and improve." },
            { title: "Collaboration", desc: "Teamwork is at the heart of everything we do." },
            { title: "Integrity", desc: "Acting with honesty and transparency in all dealings." },
            { title: "Diversity", desc: "Embracing different perspectives and backgrounds." },
            { title: "Growth", desc: "Prioritizing continuous learning and development." }
          ].map(({title, desc}) => (
            <div key={title} className="culture-value-card">
              <h3 className="culture-value-title">{title}</h3>
              <p className="culture-value-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Work Environment */}
      <section className="culture-work-section">
        <h2 className="culture-section-title">Work Environment</h2>
        <p className="culture-section-text">
          Our office is designed to foster creativity and productivity. Open spaces, collaboration zones, and quiet areas give our team the freedom to work in the best way for them.
        </p>
      </section>

      {/* Team & Collaboration */}
      <section className="culture-team-section">
        <h2 className="culture-section-title">Team & Collaboration</h2>
        <p className="culture-section-text">
          We believe in the power of diverse teams. Our people-first approach ensures every voice is heard and valued. Regular team meetings and cross-functional projects keep collaboration strong.
        </p>
      </section>

      {/* Employee Growth */}
      <section className="culture-growth-section">
        <h2 className="culture-section-title">Employee Growth & Learning</h2>
        <p className="culture-section-text">
          From workshops and mentorship programs to certifications and conferences, we invest in your professional development at every stage of your career.
        </p>
      </section>

      {/* Events & Activities */}
      <section className="culture-events-section">
        <h2 className="culture-section-title">Events & Activities</h2>
        <p className="culture-section-text">
          Team lunches, hackathons, wellness days, and community service — we balance hard work with fun and engagement.
        </p>
      </section>

      {/* Call to Action */}
      <section className="culture-cta-section">
        <h2 className="culture-cta-title">Join Our Team</h2>
        <p className="culture-cta-text">
          Interested in being part of a thriving culture? Check out our <a href="/careers" className="culture-cta-link">Careers Page</a> or contact us at <a href="mailto:careers@sisunitech.com" className="culture-cta-link">careers@sisunitech.com</a>.
        </p>
      </section>
    </div>
  );
};

export default Culture;
