require("dotenv").config();// envorment (.env ) ander store kiya huva ko load kara ka leya use karta aia ok 
const server = require("./src/app");
const  connetcdb = require("./src/config/db")
server.listen(3000,async ()=>{
    console.log("server is running at 3000 ");
    await connetcdb()
})