const server = require("./src/app");
const connectdb = require("./src/Config/db")
connectdb()
server.listen(3000,()=>{
    console.log("server is running at 3000");
    
})