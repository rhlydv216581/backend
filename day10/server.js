require("dotenv").config();
// const notes = require("./src/model/user")

const server = require('./src/app');

const dbconnction = require('./src/config/db');

server.listen(3000,async ()=>{
     try {
        console.log("server is running");

        await dbconnction();

    } catch (error) {
        console.log("MongoDB Error:", error.message);
    } 
})

