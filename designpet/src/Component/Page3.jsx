import React from 'react'
import { BsArrowUpRightCircleFill } from "react-icons/bs";

function Page3() {
  return (
    <>
        <div className='space'></div>
        <div className='demo-section'>
         <div className='demo-heading'>
            <h2>Our doctors provide a wide <br/>range of services,from routine<br/>check-ups</h2>
         </div><br/>
         <div className='demo-parent'>
         <div className='demo-parent-child1'>
          <div className='demo-parent-child11'>I have a pet dog named Max. He is a golden retriever, and he has been a part of our family for the past three years. Max is not just a pet to me; he is a true companion. He has a beautiful golden coat that shines in the sunlight, and his big, expressive eyes are full of warmth and affection</div>
          <div className='demo-parent-child12'>Surgeons<br/>Dentists<br/>Therapists<br/>Opthamologists</div>
          <div id='demo-parent-child13'>Free Call <BsArrowUpRightCircleFill/></div>
         </div>
         <div className='demo-parent-child2'>

         </div>
         </div><br/><br/><br/><br/><br/>
         {/* <div className='grid-demo'>
         <div className='grid-heading'><h2>Our doctors provide a wide <br/>range of services,from routine</h2></div><br></br>
         <div className='grid-parent'>
          <div className='grid-child1'><h2><pre>Bruno loves to play with me every day                <BsArrowUpRightCircleFill/><br/>He is a brown Labrador.   </pre></h2></div>
          <div className='grid-child2'></div>
         </div><br/><br/><br/>
         <div className='grid-parent'>
          <div className='grid-child2' id='namo'></div>
          <div className='grid-child1' ><h2><pre>Bruno loves to play with me every day                <BsArrowUpRightCircleFill/><br/>He is a brown Labrador.   </pre></h2></div>
         </div>

         </div><br/><br/><br/> */}<section className="equipment-section">
      <h2>Our doctors choose only<br />the best equipment</h2>
      <div className="equipment-grid">
        <div className="card">
          <p>All our equipment has international quality certificates</p>
          <div className="card-footer">
            <span className="icon">↗</span>
            <a href="#">More About</a>
          </div>
        </div>

        <div className="image-card">
          <img src="/71620b33f78b05238668791d77da295630a83d24.png" alt="Medical Equipment" />
        </div>

        <div className="card bordered">
          <p>All equipment undergoes special treatment</p>
          <div className="card-footer">
            <span className="icon">↗</span>
          </div>
        </div>

        <div className="image-card">
          <img src="/6699e1cd9b0ffc38c0538112ae9d78ed4ab73595.jpg" alt="Surgical Tools" />
        </div>

        <div className="card wide">
          <p>Our clinic uses proven drugs and also provides them to our clients</p>
          <div className="card-footer">
            <span className="icon">↗</span>
            <a href="#">More About</a>
          </div>
        </div>
      </div>
    </section>
<br/><br/><br/>
         <div className='multiple-box'>
              <section className="charity-section">
      <h1>We collaborate with charities around the world</h1>
      <p className="description">
        Our vet clinic prioritizes community involvement and animal welfare
        through regular charity events benefiting local animal shelters, rescue
        organizations, and related causes
      </p>
      <div className="stats">
        <div className="stat">
          <h2>|  110+</h2>
          <p>Animals saved<br />All time</p>
        </div>
        <div className="stat">
          <h2>|  64</h2>
          <p>Charitable events<br />Held</p>
        </div>
      </div>

      <h3 className="subheading">Collaborate with popular brand</h3>
      <div className="foundations-grid">
        <div className="foundation">Happy Smile Foundation</div>
        <div className="foundation">Healthy Atmosphere Foundation</div>
        <div className="foundation">Friendly Hand Foundation</div>
        <div className="foundation">We Are Together Foundation</div>
        <div className="foundation">Circle of Life Foundation</div>
        <div className="foundation">Good Hands Foundation</div>
        <div className="foundation contact">
          <a href="#contact">Contact us for cooperation →</a>
        </div>
      </div>
    </section>
     </div><br/><br/><br/><br/>
     <div className='multiple-box2'>
<section className="contact-section">
      <div className="contact-info">
        <h2>Would you like us to contact you?<br />We’re always in touch</h2>
        <a href="mailto:pet.clinic@gmail.com" className="email-link">
          pet.clinic@gmail.com →
        </a>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="tel" placeholder="Your Number" required />
        <input type="text" placeholder="Type of your Pet" />
        <input type="text" placeholder="What time should I call you?" />
        <button type="submit">
          Send →
        </button>
      </form>
    </section>
     </div>
     <div className='multiple-box3'>
           <footer className="footer-section">
      <div className="footer-top">
        <h2>Always happy to help your friend</h2>
        <button className="free-call-btn">Free Call</button>

        <div className="footer-links">
          <div>
            <h4>About Us</h4>
            <p>Address</p>
            <p>Connection</p>
          </div>
          <div>
            <h4>Services</h4>
            <p>Dentistry</p>
            <p>Documentation</p>
            <p>Vaccination</p>
            <p>Surgery</p>
            <p>Consultation</p>
            <p>Newborns</p>
          </div>
          <div>
            <h4>Doctors</h4>
            <p>Specialists</p>
            <p>Licenses</p>
            <p>Practice</p>
            <p>Vacancies</p>
          </div>
          <div>
            <h4>Equipment</h4>
            <p>Certificates</p>
            <p>Exploitation</p>
          </div>
          <div>
            <h4>Charity</h4>
            <p>Promotions</p>
            <p>Partners</p>
            <p>Achievements</p>
          </div>
          <div>
            <h4>Reviews</h4>
            <p>Our clients</p>
            <p>On platforms</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© Copywriting | All Rights Reserved</span>
        <div className="social-icons">
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-github"></i></a>
        </div>
        <div className="legal-links">
          <a href="#">Terms of Use</a> | <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
     </div>

        </div>
    </>
  )
}

export default Page3
