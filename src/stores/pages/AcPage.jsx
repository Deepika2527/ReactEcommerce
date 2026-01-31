import React from 'react'
import Nav from '../components/Nav'
import { acData } from '../data/ac'

function AcPage() {
  return (
    <>
    <Nav/>
     <div className="pageSection">
            {
                acData.map((item)=>(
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

export default AcPage