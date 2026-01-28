
// import React from 'react'

import { kitchenData } from "../data/kitchen"





const firstFiveImage = kitchenData.slice(0,5)




function Kitchen() {

  return (
    
    <>

    <div className='proTitle'>
         <h2 >Womens Clothing</h2>
    </div>
    
    
    <div className="proSection">
        
        {
             firstFiveImage.map((item)=>(
                <div key = {item.id} className="imgBox"> 
                    <img className="proImage" src={item.image}
                     alt= {item.model}  />

                </div>
             ))
           
             

           
        }
    </div></>
  )
}

export default Kitchen