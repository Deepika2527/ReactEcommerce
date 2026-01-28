import React from 'react'
import { Link } from 'react-router-dom'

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
          <div className="cart">Cart</div>
        </div>
      </div>
      <div className="subMenu">
        <ul>
          <Link to='/mobile'><li>Mobiles</li></Link>
          
          <Link to='/computer'><li>Computers</li></Link>
          <Link to="/watches"><li>Watches</li></Link>
          <li>Men Wear</li>
          <li>Women wear</li>
          <li>Furniture</li>
          <li>Ac</li>
          <li>Kitchen</li>
          <li>Speakers</li>
          <li>Tv</li>
          <li>Books</li>
          <li>Fridge</li>
          
        </ul>
      </div>
      
    </>
    
  )
}

export default Nav