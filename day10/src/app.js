const express = require("express");
const app = express();
app.use(express.json());
const notesmodul = require("./model/user")
app.post("/notes", async (req, res) => {
const {title,despr} = req.body
const newnotes = await notesmodul.create({title,despr})
   res.status(201).json({
        message : "succesfull created notes",
        newnotes
    })
});
module.exports = app