const mongoose = require("mongoose")

const noteschema = new mongoose.Schema({
title : String,
desprection : String
}) 
const notes = mongoose.model("notes",noteschema)
module.exports = notes;