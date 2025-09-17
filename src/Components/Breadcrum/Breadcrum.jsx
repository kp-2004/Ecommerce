import React from 'react'
import './Breadcrum.css'
import arrwo_icon from '../../assets/breadcrum_arrow.png'

function Breadcrum(props) {
    const {product} = props;
  return (
    <div className="breadcrum">
        HOME <img src={arrwo_icon} alt="" /> SHOP <img src={arrwo_icon} alt="" />{product.category} <img src={arrwo_icon} alt="" /> {product.name}
    </div>
  )
}

export default Breadcrum