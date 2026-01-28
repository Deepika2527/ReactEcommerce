import React from 'react'
import { menData } from '../data/men'

function MenClothing() {
    const firstFiveImage = menData.slice(0,5)
  return (
    <>
    <div className='proTitle'>
         <h2 >MenClothing</h2>
    </div>
    <div className="proSection">
       
        {
            firstFiveImage.map((item)=>(
                 <div className="imgBox" key={item.id}>
                <img src={item.image} alt={item.model} className="proImage"/>
            </div>

            ))
           
        }

    </div>
        
    </>
  )
}

export default MenClothing