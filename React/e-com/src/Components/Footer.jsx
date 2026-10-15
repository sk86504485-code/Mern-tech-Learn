import React from 'react'
import './CSS/Footer.css'
import { Link } from 'react-router-dom'


const Footer = props => {
  return (
    <>
    <div className="footer-outer">
    <div className="footer-top">
      <div className='footer-gallary'>
      <h2>Gallary</h2>
      <ul>
        <li>community</li>
        <li>Trading</li>
        <li>Picks</li>
      </ul>

    </div>
    <div className='footer-markets'>
      <h2>MarketPlace</h2>
    
        <ul>
          <li><Link>Trading</Link></li>
          <li> <Link>Best selling</Link> </li>
        <li><Link>Latest</Link></li>
        </ul>

    </div>
    <div className='footer-magazine'>
      <h2>Magazine</h2>
      <ul>
        <li><Link>Art Skills</Link></li>
        <li><Link>Career</Link> </li>
        <li> <Link>Inspriation</Link> </li>
        <li><Link>News</Link></li>
      </ul>

    </div>
    <div className='footer-subscribe'>
      <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero esse nulla temporibus saepe alias officiis nesciunt at accusantium reprehenderit voluptas.</h4>
      <input type="text"placeholder='Subscribe'/>

    </div>
    </div>
    
    </div>
      
    </>
  )
}



export default Footer
