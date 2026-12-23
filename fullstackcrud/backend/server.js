require("dotenv").config()
const server = require("./src/app")
const connetodb = require("./config/db");
server.listen(3000, async ()=>{
    await connetodb();    
        console.log("server is running at 3000");
        
    
})
