import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Search = () => {
   const [keyword,setkeyword]=useState("");
   const navigate=useNavigate();

   const searchHandler =()=>{
            navigate('/search?keyword='+keyword)
   }

  return (
     <div className="input-group">

            <input
              type="text"
              className="form-control"
              placeholder="Enter Product Name..."
              onChange={(e)=>setkeyword(e.target.value)}
              onBlur={searchHandler}
            />


            <button   onClick={searchHandler}     className="btn btn-primary">
              <i className="fa-solid fa-search"></i>
            </button>


          </div>
  )
}

export default Search
