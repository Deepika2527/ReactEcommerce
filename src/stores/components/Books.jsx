import React from 'react'
import {booksData} from '../data/books'

function Books() {
    const firstFiveImage = booksData.slice(0,5)
  return (
    <div>
        <div className='proTitle'>
         <h2 >Books</h2>
    </div>
    
    <div className="proSection">
        
        {
             firstFiveImage.map((item)=>(
                <div key = {item.id} className="imgBox"> 
                    <img className="proImage" src={item.image}
                     alt= {item.model}  />

                </div>
             ))
           
             

           
        }
    </div>
    </div>
  )
}

export default Books