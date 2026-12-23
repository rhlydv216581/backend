const express = require('express')
const app = express();
app.use(express.json())

const notesmodul = require("../module/user.mod")
app.post("/notes", async (req,res)=>{
const {title ,desprection } = req.body;
     newnotes =  await notesmodul.create({
        title,desprection
    })
    res.status(200).json({
        messgae : " succes fully created data "
    })
})
 app.get("/notes",async(req,res)=>{
    newnotes =  await notesmodul.find();
    res.status(200).json({
        messgae : " we can see all data here ",
      newnotes
        
    })
 
})
app.patch("/notes/:id",async (req,res)=>{
    const {id} = req.params
    const {desprection} = req.body
    notesupadte =  await notesmodul.findByIdAndUpdate(id,{desprection})
    res.status(200).json({
        message : " you upadte succesfully"
    })
})
app.delete("/notes/:id",async (req,res)=>{
    const {id} =req.params;
    const newnotes = await notesmodul.findByIdAndDelete(id)
    res.status(200).json({
        messgae : " itis deleted succesfull",
        newnotes
    })
})


module.exports = app;