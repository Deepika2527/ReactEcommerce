import React from 'react'
import Nav from '../components/Nav'
import { speakerData } from '../data/speaker'

function SpeakerPage() {
  return (
    <>
    <Nav/>
     <div className="pageSection">
                {
                    speakerData.map((item)=>(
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

export default SpeakerPage