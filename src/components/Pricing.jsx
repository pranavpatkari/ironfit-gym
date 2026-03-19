const plans = [
  { name: 'Basic', price: '999', features: ['Gym Access', 'Locker Room', '2 Group Classes/week', 'Basic Assessment'], popular: false },
  { name: 'Pro', price: '1,799', features: ['Everything in Basic', 'Unlimited Classes', '1 PT Session/week', 'Diet Consultation', 'Guest Pass'], popular: true },
  { name: 'Elite', price: '2,999', features: ['Everything in Pro', 'Daily PT Sessions', 'Custom Meal Plan', 'Spa Access', 'Priority Booking'], popular: false },
];

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <h2 className="section-title">Simple <span>Pricing</span></h2>
      <p className="section-sub">No hidden fees. Cancel anytime.</p>
      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <div className={`pricing-card ${plan.popular ? 'popular' : ''}`} key={i}>
            {plan.popular && <div className="popular-badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <div className="price">₹{plan.price}<span>/month</span></div>
            <ul className="features">
              {plan.features.map((f, j) => <li key={j}>✅ {f}</li>)}
            </ul>
            <button className={plan.popular ? 'btn-primary' : 'btn-outline'}>Get Started</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
