const mongoose = require("mongoose") 
async function connectendb () {
    await mongoose.connect(process.env.mongo_env)
    console.log("backced is connted");
}
module.exports = connectendb ;