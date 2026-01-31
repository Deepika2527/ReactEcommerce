import React from 'react'
import { Link, Route } from 'react-router-dom'
// import MobileSingle from '../singles/MobileSingle'

function Nav() {
  return (
    <>
      <div className="navSection">
        <div className="title">
          <h2>MyMart</h2>
        </div>
        <div className="search">
          <input type="search" name="" id="" placeholder='seacch....' />
        </div>
        <div className="user">
          <div className="user-detail">
            SignIn/sign/up
          </div>
          
        </div>
        <div className="cart">Cart</div>
      </div>
      <div className="subMenu">
        <ul>
          <Link to='/mobile'><li>Mobiles</li></Link>

          <Link to='/computer'><li>Computers</li></Link>
          <Link to="/watches"><li>Watches</li></Link>
          <Link to="/women"> <li>Women wear</li></Link>

          <Link to="/men">   <li>Men Wear</li></Link>
          <Link to="/furniture"><li>Furniture</li></Link>
          <Link to="/ac"><li>Ac</li></Link>
          <Link to="/kitchen"><li>Kitchen</li></Link>
          <Link to="/book"><li>Books</li></Link>
          <Link to="/speaker"><li>Speaker</li></Link> 
          <Link to="/tv"><li>Tv</li></Link>
          <Link to="/fridge"><li>Fridge</li></Link> 









        </ul>
      </div>

    </>

  )
}

export default Nav