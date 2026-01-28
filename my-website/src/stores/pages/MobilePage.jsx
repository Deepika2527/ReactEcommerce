import React from 'react'
import { mobileData } from '../data/mobiles'
import Nav from '../components/Nav'


function MobilePage() {
  return (
    <>
    <Nav/>
    <div className='pageSection'>
      {
        mobileData.map((item)=>{
          return(
             <div>
              
            <div className='pageImg' key = {item.id}>
              <img src={item.image} alt={item.model} />

            </div>
            <div className='proModel'>
              {item.company} , {item.model}
            </div>
             </div>
            
           
          )
        })
      }

        
    </div>
        
    </>
  )
}

export default MobilePage