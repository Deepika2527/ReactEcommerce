import React from 'react'
import { mobileData } from '../data/mobiles'
import { useParams } from 'react-router-dom'
import Nav from '../components/Nav';


function MobileSingle() {
   const {id} = useParams();
   let product = mobileData.find((item)=> item.id === id);
   console.log(product);
   console.log(id);
   
   
  return (
   <>
   <Nav/>
    <div className='singlePage'>
        <div className="singleImg">
            <img src={product.image} alt="" />
        </div>
      
      <div className="singleDetails">
        <div className="singleComp space">
            <h3>{product.company}</h3>
        </div>
          <div className="singlePro space">
            <h3>{product.model}</h3>

        </div>
        <div className="singlePrice space">
            <h2>{product.price}</h2>
        </div>

        <div className="singleDes space">
            <p>{product.description}</p>
        </div>
        <button id="cart">Add To Cart </button>

      </div>
        
        
        

    </div>
   
   </>
  )
}

export default MobileSingle