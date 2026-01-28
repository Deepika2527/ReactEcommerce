import React from 'react'
import { watchData } from '../data/watch'
   const firstFiveImage = watchData.slice(0,5)

function Watches() {
  return (
    <>
    <div className='proTitle'>
         <h2 >Watches</h2>
    </div>
    <div className='proSection'>
    {
        firstFiveImage.map((item)=>(
            <div className="imgBox" key={item.id}>
                <img src={item.image} alt={item.model}  className="proImage"/>
            </div>
        ))
    }
    </div>
        
    </>
  )
}

export default Watches