const express = require("express")
const app = express();
app.use(express.json())
const usermodule = require("./model/user");
//create notes 
// const  {title,desprectiopn}= res.body
app.post("/notes", async (req,res) => {
    const {title,desprection} = req.body
    newnotes =  await usermodule.create({
        title,desprection
    })
    res.status(201).json({
        message : " you created succes fuilly",
        newnotes
    })

})
// sab notes get
// 
app.get("/notes",async (req,res) => {
    const shownotes = await usermodule.find()
    res.status(200).json({
        message : "you show sucessfully",
        shownotes
    })
})

//delete note /notes/:id
// issa mai deleted note with the id from req id from param
app.delete("/notes/:id",async (req,res) => {
const {id} = req.params
const  deletenotes = await usermodule.findByIdAndDelete(id)
 res.status(200).json({
    message: " deleteed suceesfuylly",
    deletenotes
 })
})
// ye hai dispatch
app.patch("/notes/:id",async (req,res)=>{
    const {id} = req.params
    const {desprection} = req.body
    notesupadte =  await usermodule.findByIdAndUpdate(id,{desprection})
    res.status(200).json({
        message : " you upadte succesfully"
    })
})
module.exports = app;