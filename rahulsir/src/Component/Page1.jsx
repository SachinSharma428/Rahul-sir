import React from 'react';
import { MdOutlineLocalPhone } from "react-icons/md";
import { BsArrowUpRightCircleFill } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneAlt } from 'react-icons/fa';

function Page1() {
  return (
    <div className='page1-box'>
          <div className='heading-section'>
          <div className='top-heading'><h1>We are Pet.</h1></div>
          <div className='top-heading1'><a href="tel:+16715550110" className="phone-button">📞 +1 (671) 555-0110</a></div>
          <div className='subtitle-heading'>
            <h2> Caring Vets, Healthy Pets - Trust Us</h2>
          </div>
          </div><br/><br/><br/>


          {/* <div className='image-section'>
            <div className='image-parent1'>
              <div className='cat-box'><div className='inner-cat-box'></div></div>
              <div className='cat-content'></div>
            </div>
            <div className='image-parent2'></div>

          </div> */}
                <div className='image-section'>
                <div className='image-section-parent1'>
                  <div className='cat-image'><div className='inner-cat-image'>
                    <div id='a1'></div>
                    <div id='a2'></div>
                  </div></div>
                  <div className='cat-content'>
                    <div className='inner-cat-content'>
                     <h4> Our  veterinary clinc is a <br/>compassionate and skilled facility<br/>dedicated to providing high-quality<br/> medical care for pets.</h4><br/><br/>
   <div class="container">
    <button class="services-btn">
      <span class="services-text">Services</span>
      <span class="services-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
          <path d="M5 19L19 5"/>
          <path d="M9 5h10v10"/>
        </svg>
      </span>
    </button>
  </div>
                    </div>
                  </div>
                  <br/><br/>
                  <div className='image-section-parent1-heading'>
                    <CiLocationOn /> 27115 Ash Dr.San Jose,South Dakota 83475
                  </div>
                  
                </div>
                <div className='image-section-parent2'>
                 <div className='image-section-parent2-child1'><div className='inner-image-section-parent2-child1'>
                  <div className='d1'></div>
                  <div className='d2'></div>
                 </div></div>
                 <div className='image-section-parent2-child2'>
                  <div className='inner-image-section-parent2-child2'>
                    <div className='cat-part1'></div>
                    <div className='cat-part2'></div>
                  </div>
                  <br/><div className='service-btn'>Reviews <BsArrowUpRightCircleFill/></div>
                  <div className='cat-part3'>
                    <div className='cat-part33'></div>
                  </div>
                 </div>
                 <div id='baccha'>
                  Trust us to be your go-to vet <br/>
                 Clinc for all your pet's healthcare<br/>
                 needs.
                 </div>
                </div>
                </div>
          
    </div>
  )
}

export default Page1

