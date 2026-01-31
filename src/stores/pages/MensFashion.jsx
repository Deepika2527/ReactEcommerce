import React from 'react'
import { menData } from '../data/men'
import Nav from '../components/Nav'

function MensFashion() {
  return (
    <>
    <Nav/>

    <div className='pageSection'>

         {
        menData.map((item)=>(
            <div key={item.key}>
                <div className='pageImg'>
                    <img src={item.image} alt={item.model}/>
                </div>
                <div className='proModel'>
                    {item.model} - {item.description}

                </div>
            </div>
        ))
     }

    </div>
     

    
    </>
  )
}

export default MensFashion