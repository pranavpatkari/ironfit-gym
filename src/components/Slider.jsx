import { useState, useEffect } from 'react';

const slides = [
  { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200', caption: 'World Class Equipment' },
  { url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200', caption: 'Expert Trainers' },
  { url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200', caption: 'Real Results' },
  { url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200', caption: 'Strong Community' },
];

function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="slider-section" id="slider">
      <h2 className="section-title">Our <span>Facility</span></h2>
      <p className="section-sub">Take a look inside IronFit</p>
      <div className="slider">
        <img src={slides[current].url} alt={slides[current].caption} className="slide-img" />
        <div className="slide-caption">{slides[current].caption}</div>
        <div className="slide-dots">
          {slides.map((_, i) => (
            <span key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <button className="slide-btn left" onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}>&#8592;</button>
        <button className="slide-btn right" onClick={() => setCurrent((current + 1) % slides.length)}>&#8594;</button>
      </div>
    </section>
  );
}

export default Slider;
