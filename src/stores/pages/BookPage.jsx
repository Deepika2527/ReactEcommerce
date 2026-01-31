import React from 'react'
import Nav from '../components/Nav'
import { booksData } from '../data/books'

function BookPage() {
  return (
    <>
    <Nav/>
     <div className="pageSection">
                {
                    booksData.map((item)=>(
                        <div>
                            <div className="pageImg" key={item.id}>
                                <img src={item.image} alt="" height={200} width={200} />
        
                            </div>
                            <div className="proModel">
                                {item.title} - {item.description}
                            </div>
                        </div>
                    ))
                }
            </div>
        
    </>
  )
}

export default BookPage