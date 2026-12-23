const mongoose = require("mongoose");
const notesschema = new mongoose.Schema({
    title : String,
    desprection : String
})
const notes = mongoose.model("notes",notesschema);
module.exports = notes;