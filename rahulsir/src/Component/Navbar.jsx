import React,{useState} from 'react';

function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <div>
        <nav className="navbar">
    <div className='navbar-box'>
      <div className="navbar-container">
        <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="logo">Pet.</div>
          <li><a href="#about" className="active">About Us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#doctors">Doctors</a></li>
          <li><a href="#equipment">Equipment</a></li>
          <li><a href="#charity">Charity</a></li>
          <li><a href="#reviews">Reviews</a></li>
        </ul>

        <div className="buttons">
          <button className="btn-outline">Questionnaire</button>
          <button className="btn-filled">Free Call</button>
        </div>

        <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
      </div>
    </nav>
    </div>
  )
}

export default Navbar
