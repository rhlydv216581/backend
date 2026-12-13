require("dotenv").config();
const server = require('./src/app');
const connedb = require('./src/Config/db');
const notesmodl = require('./src/models/notes.model');

//poast method  /notes { title : " desprexction"}

server.post("/notes",async (req,res)=>{
const { title ,  desprecrtion } = req.body
    const notess = await notesmodl.create({
        title,desprecrtion
    })
    res.status(201).json({
        message : "succesfull created notes",
        notess
    })
})
server.listen(3000,()=>{
    console.log("it is rnning at 3000");
    
})
connedb();