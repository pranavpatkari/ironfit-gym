function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">No. 1 Gym in Pune</div>
        <h1>Train Hard.<br /><span>Live Strong.</span></h1>
        <p>Transform your body and mind with expert trainers, world-class equipment, and a community that pushes you to your best.</p>
        <div className="hero-btns">
          <a href="#contact" style={{textDecoration: 'none'}}>
            <button className="btn-primary">Start Free Trial</button>
          </a>
          <a href="#pricing" style={{textDecoration: 'none'}}>
            <button className="btn-secondary">View Plans</button>
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="stat-num">500+</div><div className="stat-label">Active Members</div></div>
          <div className="stat"><div className="stat-num">15+</div><div className="stat-label">Expert Trainers</div></div>
          <div className="stat"><div className="stat-num">10 Yrs</div><div className="stat-label">Experience</div></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
