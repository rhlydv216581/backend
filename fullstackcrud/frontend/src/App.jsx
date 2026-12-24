import React, { useEffect, useState } from 'react'
import axios from 'axios'
import "./App.scss"
const App = () => {
 const [notes , setnotes ]=useState([]);
async function apicall() {
  try {
    console.log("API calling...");

    const res = await axios.get("http://localhost:3000/notes");

    console.log( res.data);

    setnotes(res.data.
newnotes
);

  } catch (error) {
    console.log("API Error:", error.message);
  }
}
 useEffect(() => {
// console.log(apicall());
console.log("hello");

  apicall()
 }, [])
 
  return (
    <div className='home'>
      
      <div className="information">
        {notes.map((item)=>(
          <div className="notes">

            <h1> {item.title} </h1> 
            <p>{item.desprection}</p>
          </div>
        ))}
        
      </div>
    </div>
  )
}

export default App
