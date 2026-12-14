const moongoose = require("mongoose");

const dbconnction = async ()=>{
    await moongoose.connect(process.env.mongo_uri)
    console.log("server  is conneted to data based");
    
}
module.exports = dbconnction ;