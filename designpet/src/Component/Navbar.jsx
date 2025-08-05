import React from 'react'
import { VscThreeBars } from "react-icons/vsc";
function Navbar() {
  return (
   
    <div className='first-parent'>
      <div className='second-parent'>
        <div className='second-parent-child'><h1>Pet.</h1></div>
        <div className='third-parent'>
            <div className='third-parent-child'><h3>About Us</h3></div>
            <div className='third-parent-child' id='a1'><h3>Services</h3></div>
            <div className='third-parent-child' id='a1'><h3>Doctors</h3></div>
            <div className='third-parent-child' id='a1'><h3>Equipment</h3></div>
            <div className='third-parent-child' id='a1'><h3>Charity</h3></div>
            <div className='third-parent-child' id='a1'><h3>Reviews</h3></div>
        </div>
      </div>
      <div className='fourth-parent'>
        <div className='fourth-parent-child' id='nav-btn1'><h3>Questionnaire</h3></div>
        <div className='fourth-parent-child' id='nav-btn2'><h3>Free Call</h3></div>
        <div className='fourth-parent-child' id='nav-btn3'><h3><VscThreeBars /></h3></div>
      </div>
      
    </div>
    

  )
}

export default Navbar
