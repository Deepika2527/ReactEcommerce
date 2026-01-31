import React from 'react'
import {furnitureData} from '../data/furniture'
import Nav from '../components/Nav'


function FurniturePage() {
  return (
    <>
     <Nav/>

    <div className="pageSection">
            {
                furnitureData.map((item)=>(
                    <div>
                        <div className="pageImg" key={item.id}>
                            <img src={item.image} alt="" height={200} width={200} />
    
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

export default FurniturePage