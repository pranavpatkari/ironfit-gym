const services = [
  { icon: '🏋️', title: 'Weight Training', desc: 'Build strength with our premium free weights and machines.' },
  { icon: '🥊', title: 'Boxing & MMA', desc: 'Learn combat sports from certified fighters and coaches.' },
  { icon: '🧘', title: 'Yoga & Flexibility', desc: 'Improve mobility and reduce stress with daily yoga sessions.' },
  { icon: '🚴', title: 'Cardio Zone', desc: 'Burn fat fast with treadmills, cycles, and rowing machines.' },
  { icon: '🍎', title: 'Diet & Nutrition', desc: 'Get a custom meal plan from our in-house nutritionist.' },
  { icon: '👥', title: 'Group Classes', desc: 'Stay motivated with Zumba, HIIT, and CrossFit group sessions.' },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <h2 className="section-title">Our <span>Services</span></h2>
      <p className="section-sub">Everything you need to reach your fitness goals</p>
      <div className="cards-grid">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <div className="card-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
