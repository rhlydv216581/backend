const mongoose = require("mongoose");


const connedb =  async () => {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("databased is conneted to day9");
    
}
module.exports = connedb;