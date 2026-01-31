import React from 'react'
import { watchData } from '../data/watch'
import Nav from '../components/Nav'


function WatchPage() {
  return (
    <>
    <Nav/>
    <div className='pageSection'>
      {
        watchData.map((item)=>{
          return(
             <div>
              
            <div className='pageImg' key = {item.id}>
              <img src={item.image} alt={item.model} />

            </div>
            <div className='proModel'>
              {item.company}- {item.description}
            </div>
             </div>
            
           
          )
        })
      }

        
    </div>
        
    </>
  )
}

export default WatchPage