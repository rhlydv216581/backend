const server = require('./src/app');
const notes = []
server.post("/note",(req,res)=>{
    notes.push(...req.body)
    res.status(201).json({
        message : " we succes fully created elemtemt",
        data : notes
    })
    console.log(notes);
    
})
server.get("/",(req,res)=>{
    res.status(200).json({
        message : " here you can see data of note",
        notes : notes
    
    })
})
server.delete("/note/:index", (req, res) => {

    delete notes[req.params.index];

    res.status(200).json({
        message: "Note deleted successfully",
        data: notes
    });

});
server.patch("/notes/:ind",(req,res)=>{
    notes[req.body.des]
})
server.listen(3000,()=>{
    console.log("server is running in 3000");
    
})