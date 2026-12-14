
const mogoose = require("mongoose");
const notesschema = new mogoose.Schema({
  
    title: {
        type: String,
        required: true
    },
    despr: {
        type: String,
        required: true
    }
})
const notes = mogoose.model("mama",notesschema)
module.exports = notes;