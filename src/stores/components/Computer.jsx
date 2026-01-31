import React from 'react'
import { computerData } from '../data/computers'


const firstFiveImage = computerData.slice(0,5)


function Computer() {
  return (
    <>
   <div className='proTitle'>
         <h2 >Computer</h2>
    </div>
    <div className='proSection'>       
        {
           
            firstFiveImage.map((item)=>(
    
                <div key={item.id} className="imgBox">

                   <img src={item.image} alt={item.model} className="proImage" />
                </div>
            ))
        }
    </div>
    </>
  )
}

export default Computer