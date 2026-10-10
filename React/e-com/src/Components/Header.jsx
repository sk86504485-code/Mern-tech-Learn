import React from 'react'
import './CSS/Header.css'
import { IoIosCall } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { MdOutlineAccountCircle } from "react-icons/md";
import { FaOpencart } from "react-icons/fa";

const Header = () => {
  return (
    <>
    <div className="subheader">
     <span>

       <IoIosCall/>+91 8650442654
     </span>
     <span>
       Get 50% off on selected item| Show now
     </span>
     <span>
      <select name="" id=""  className='select-lang'>
        <option value="">English</option>
        <option value="">Hindi</option>
      </select>
     </span>


    
    </div>
<div className="header-outer">
  <div className="header-logo">
    <img src="logo.png" alt="logo"  />
  </div>
  <div className="header-menu">
    <ul>
      <li>Catagory</li>
      <li>Deals</li>
      <li>What`s new</li>
      <li>Delivery</li>
    </ul>
  </div>
  <div className="searchs">
    <input type="text" />
     <FaSearch />
  </div>
  <div className="header-btn">
    <button>
      <MdOutlineAccountCircle/>
      Account
    </button>
    <button>
      <FaOpencart/> Cart
    </button>
  </div>
</div>

    </>
  )
}

export default Header
