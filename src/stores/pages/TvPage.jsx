import React from 'react'
import Nav from '../components/Nav'
import { tvData } from '../data/tv'

function TvPage() {
  return (
    <>
    <Nav/>
     <div className="pageSection">
                {
                    tvData.map((item)=>(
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

export default TvPage