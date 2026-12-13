const server = require("./src/app")
const notes = [];

server.post("/notes",(req,res)=>{
    notes.push(...req.body)
    console.log(notes);
    res.status(201).json({
        message : " tu created sucessfully",
        notes : notes
    });
})
server.get("/",(req,res)=>{
res.status(201).json({
    message : "we show sucess fully data",
    notes : notes
})
})
server.delete("/notes/:ind", (req, res) => {
    notes.splice(req.params.ind);

    res.status(200).json({
        message: "Note deleted successfully",
        notes: notes
    });
});
server.listen(3000,()=>{
    console.log("server is running at port 3000");
    
})