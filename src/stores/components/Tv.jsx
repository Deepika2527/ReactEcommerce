import React from 'react'
import {tvData}  from '../data/tv'

function Tv() {
    let  firstFiveImage = tvData.slice(0,5)
  return (
    
    <>
    <div className='proTitle'>
         <h2 >Tv</h2>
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

export default Tv