
// import React from 'react'
import { mobileData } from "../data/mobiles";


const firstFiveImage = mobileData.slice(0,5)




function Mobile() {
  return (
    
    <>
  <div className='proTitle'>
         <h2 >Mobile</h2>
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
    </div>
    </>
  )
}

export default Mobile