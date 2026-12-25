import React, { useEffect, useState } from 'react'
import {useForm} from 'react-hook-form'
import axios from 'axios'
import "./App.scss"
const App = () => {
 const [notes , setnotes ]=useState([]);

const {register,reset,handleSubmit,formState:{error}
}= useForm()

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
 async function deletehandle (id) {
  console.log(id);
  await axios.delete(`http://localhost:3000/notes/${id}`)
  apicall()
 }
 const onSubmit = async (data) => {
   await axios.post("http://localhost:3000/notes",data)
   apicall()
  reset()
};
  return (
    <div className='home'>
   <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("title",{
          required : " plz enter title"
        })}  />
        <input {...register("desprection",{
          title : "desprection tho likha "
        })}/>
        <button type="submit">Submited</button>
    
      </form>
      <div className="information">
        {notes.map((item)=>(
          <div className="notes">

            <h1> {item.title} </h1> 
            <p>{item.desprection}</p>
          <button onClick={()=> deletehandle(item._id)}>Delete</button>
          <button >Update</button>
          </div>
        ))}
        
      </div>
    </div>
  )
}

export default App
