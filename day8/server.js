// issa ka kaam haia server ko start karna aur connected karna hai mongodb mai ok
const server = require("./src/app");
const moongoose = require("mongoose")
function connectedtodatabased() {
 // you get uri from mongo compas atlas just copy string and past
    moongoose.connect("uri/day8").then(()=>{
    console.log("databased is connted ");
    
})  
}

connectedtodatabased()
server.listen(()=>{
    console.log("server is running 3000 ");
    
})