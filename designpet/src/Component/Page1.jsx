import React from 'react'
import { MdOutlineLocalPhone } from "react-icons/md";
import { BsArrowUpRightCircleFill } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";


function Page1() {
  return (
    <>
    <div className='parent-section'>
      <div className='heading-section'>
        <div className='heading-section-child'><h1>We are Pet.</h1></div>
        <div className='heading-section-child1'><MdOutlineLocalPhone/> +01-9056437488</div>
      </div>
    </div><br/>
    <div className='statement-section'>
       <h3> Caring vets,Healthy Pets - Trust Us</h3>
      </div><br/><br/><br/><br/>
      <div className='image-section'>
      <div className='image-section-parent1'>
        <div className='cat-image'><div className='inner-cat-image'></div></div>
        <div className='cat-content'>Our  veterinary clinc is a <br/>compassionate and skilled facility<br/>dedicated to providing high-quality<br/> medical care for pets.<br/><br/><div className='service-btn'>Services <BsArrowUpRightCircleFill/></div></div>
        <br/><br/>
        <div className='image-section-parent1-heading'>
          <CiLocationOn /> 27115 Ash Dr.San Jose,South Dakota 83475
        </div>
        
      </div>
      <div className='image-section-parent2'>
       <div className='image-section-parent2-child1'><div className='inner-image-section-parent2-child1'></div></div>
       <div className='image-section-parent2-child2'>
        <div className='inner-image-section-parent2-child2'></div>
        <br/><div className='service-btn'>Reviews <BsArrowUpRightCircleFill/></div>
       </div>
       <div id='baccha'>
        Trust us to be your go-to vet <br/>
       Clinc for all your pet's healthcare<br/>
       needs.
       </div>
      </div>
      </div>
      <div className='pet-advice'>
    <div className='H1'><h1>Our clinic provides a wide range of <br/> services</h1></div>
      </div>
    </>
  )
}

export default Page1
