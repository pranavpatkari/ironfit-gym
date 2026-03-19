function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800" alt="About IronFit" />
        </div>
        <div className="about-text">
          <div className="hero-badge">Who We Are</div>
          <h2 className="about-title">More Than Just A <span>Gym</span></h2>
          <p>Founded in 2015, IronFit has been Pune's most trusted fitness destination for over 10 years.</p>
          <p style={{marginTop: '16px'}}>Our certified trainers, state-of-the-art equipment, and welcoming community make us perfect for beginners and pros alike.</p>
          <div className="about-highlights">
            <div className="highlight"><div className="highlight-icon">🏆</div><div><h4>Award Winning</h4><p>Best Gym in Pune 2023 & 2024</p></div></div>
            <div className="highlight"><div className="highlight-icon">💪</div><div><h4>Certified Trainers</h4><p>Internationally certified coaches</p></div></div>
            <div className="highlight"><div className="highlight-icon">🕐</div><div><h4>Open 24/7</h4><p>Train anytime, on your schedule</p></div></div>
            <div className="highlight"><div className="highlight-icon">📍</div><div><h4>Prime Location</h4><p>Central Pune, easily accessible</p></div></div>
          </div>
          <button className="btn-primary" style={{marginTop: '32px'}}>Meet Our Team</button>
        </div>
      </div>
    </section>
  );
}

export default About;
