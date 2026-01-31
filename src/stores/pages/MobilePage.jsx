import React from 'react'
import { mobileData } from '../data/mobiles'
import Nav from '../components/Nav'
import { Link } from 'react-router-dom'


function MobilePage() {
  return (
    <>
    <Nav/>
    <div className='pageSection'>
      {
        mobileData.map((item)=>{
          return(
             <div key = {item.id} >
              <Link to={`/mobiles/${item.id}`}>
               <div className='pageImg'>
              <img src={item.image} alt={item.model} />

            </div>
              
              
              </Link>

         
             
              
            {/* <div className='pageImg'>
              <img src={item.image} alt={item.model} />

            </div> */}
            <div className='proModel'>
              {item.company} - {item.description}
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