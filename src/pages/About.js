import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About Chai Brew</h1>
        <p>Our story, mission, and passion for authentic Indian beverages</p>
      </div>

      <div className="about-content">
        <section className="about-story">
          <div className="container">
            <div className="about-grid">
              <div className="about-text">
                <h2>Our Story</h2>
                <p>Founded in 2018, Chai Brew began with a simple mission: to bring authentic Indian coffee and tea experiences to coffee lovers everywhere. What started as a small cart in a local market has grown into a beloved destination for those seeking the rich flavors of traditional Indian beverages.</p>
                <p>Our founder, Arjun Patel, grew up in a family where brewing the perfect cup of chai was considered an art form. After years of working in corporate cafes, he decided to return to his roots and share the authentic flavors he grew up with.</p>
              </div>
              <div className="about-image">
                <div className="image-placeholder">
                  <span className="emoji">☕</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-values">
          <div className="container">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <span>🌱</span>
                </div>
                <h3>Sustainability</h3>
                <p>We source our ingredients ethically and work directly with farmers to ensure fair compensation and sustainable practices.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">
                  <span>🤝</span>
                </div>
                <h3>Community</h3>
                <p>We believe in creating spaces where people can connect, share stories, and build relationships over a cup of chai.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">
                  <span>✨</span>
                </div>
                <h3>Authenticity</h3>
                <p>We never compromise on the authentic flavors and traditional methods that make our beverages special.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-team">
          <div className="container">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-image">
                  <div className="image-placeholder">
                    <span>👨‍🍳</span>
                  </div>
                </div>
                <h3>Arjun Patel</h3>
                <p className="member-role">Founder & Head Barista</p>
                <p className="member-bio">With over 15 years of experience in the coffee industry, Arjun brings his passion for authentic Indian beverages to every cup.</p>
              </div>
              <div className="team-member">
                <div className="member-image">
                  <div className="image-placeholder">
                    <span>👩‍🍳</span>
                  </div>
                </div>
                <h3>Priya Sharma</h3>
                <p className="member-role">Master Tea Blender</p>
                <p className="member-bio">Priya's expertise in spice blending and tea preparation ensures our chai offerings are always exceptional.</p>
              </div>
              <div className="team-member">
                <div className="member-image">
                  <div className="image-placeholder">
                    <span>👨‍💼</span>
                  </div>
                </div>
                <h3>Vikram Mehta</h3>
                <p className="member-role">Operations Manager</p>
                <p className="member-bio">Vikram ensures that our cafes run smoothly while maintaining our commitment to quality and service.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;