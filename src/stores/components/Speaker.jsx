import React from 'react'
import {speakerData} from '../data/speaker'

function Speaker() {
  let firstFiveImage = speakerData.slice(0,5)
  return (
    
    <>
  <div className='proTitle'>
         <h2 >Speaker</h2>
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

export default Speaker