function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">IRON<span>FIT</span></div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#slider">Gallery</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button className="nav-cta">Join Now</button>
    </nav>
  );
}

export default Navbar;
