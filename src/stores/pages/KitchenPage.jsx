import React from 'react'
import Nav from '../components/Nav'
import { kitchenData } from '../data/kitchen'

function KitchenPage() {
  return (
    <>
    <Nav/>
      <div className="pageSection">
            {
                kitchenData.map((item)=>(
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

export default KitchenPage