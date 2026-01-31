import React from 'react'

import { furnitureData } from '../data/furniture'
   const firstFiveImage = furnitureData.slice(0,5)

function Furniture() {
  return (
    <>

    <div className='proTitle'>
         <h2 >Furniture</h2>
    </div>
   
    <div className='proSection'>
    {
        firstFiveImage.map((item)=>(
            <div className="imgBox" key={item.id}>
                <img src={item.image} alt={item.model}  className="proImage" />
            </div>
        ))
    }
    </div>
        
    </>
  )
}

export default Furniture