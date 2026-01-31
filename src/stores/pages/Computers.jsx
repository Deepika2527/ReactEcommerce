import React from 'react'
import Nav from '../components/Nav'
import { computerData } from '../data/computers'

function Computers() {
  return (
    <>
    <Nav/>
    <div className="pageSection">
        {
            computerData.map((item)=>(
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

export default Computers