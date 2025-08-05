import React from 'react'

function Item({Image,title,info,btn}) {
  return (

    <div className='pet-boxes'>
      <div className='image-box'><img src={Image} className='pet-image' ></img></div>
      <div className='title-box'>{title}</div>
      <div className='info-box'>{info}</div>
      <div className='pet-btn'>{btn}</div>
    </div>
    

  )
}

export default Item;
