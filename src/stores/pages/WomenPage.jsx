import React from 'react'
import { womanData } from "../data/woman"
import Nav from '../components/Nav'

function WomenPage() {
  return (
    < >
      <Nav/>
    <div className='pageSection'>
      {
        womanData.map((item)=>{
          return(
             <div  key = {item.id}>
              
            <div className='pageImg'>
              <img src={item.image} alt={item.model} />

            </div>
            <div className='proModel'>
              {item.model} - {item.description}
            </div>
             </div>
            
           
          )
        })
      }

        
    </div>  
    </>
  )
}

export default WomenPage