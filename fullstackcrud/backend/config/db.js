const mongoose = require("mongoose");
async function  connectdb() {
    await mongoose.connect(process.env.mongo_env),
    console.log("server is conneted to databased");
}
 module.exports = connectdb;