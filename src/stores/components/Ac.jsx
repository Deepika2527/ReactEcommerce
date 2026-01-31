import React from 'react'
import { acData } from '../data/ac'


function Ac() {
    const firstFiveImage =acData.slice(0,5)
  return (
    <>
    <div className='proTitle'>
         <h2 >Air condtions</h2>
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

export default Ac