import React from 'react'
import { fridgeData } from '../data/fridge'
import Nav from '../components/Nav'


function FridgePage() {
  return (
    <>
    <Nav/>
     <div className="pageSection">
                {
                    fridgeData.map((item)=>(
                        <div>
                            <div className="pageImg" key={item.id}>
                                <img src={item.image} alt="" />
        
                            </div>
                            <div className="proModel">
                                {item.model} - {item.description}
                            </div>
                        </div>
                    ))
                }
            </div>
        
    </>
  )
}

export default FridgePage