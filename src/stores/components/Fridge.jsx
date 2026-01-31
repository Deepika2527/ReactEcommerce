import React from 'react'
import {fridgeData} from '../data/fridge'

function Fridge() {
    let firstFiveImage = fridgeData.slice(0,5)
  return (
    <>
    <div className='proTitle'>
         <h2 >Fridge</h2>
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

export default Fridge