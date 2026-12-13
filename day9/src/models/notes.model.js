const mongoose = require("mongoose")
const notesschema = new mongoose.Schema({
    title : String,
    desprecrtion : String,
})
const notesmodl = new mongoose.model("notes",notesschema)
module.exports = notesmodl