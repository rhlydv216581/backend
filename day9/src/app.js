//  mongodb mai  cluster hai  = storage  + processer hai ok
// ek cluseter mai bhot saara databased store kar sakt hai 
// aur ek databased mai bhot saaar data store kar sakt hai 
// ----------- ye jh profeesional bolna hota hai 
// Hierarchy yaad rakho
// 1. Cluster → Multiple databases rakh sakta hai.
// 2. Database → Multiple collections rakh sakta hai.
// 3. Collection → Multiple documents rakh sakti hai.
// 4. Document → Actual data store karta hai (JSON-like BSON format mein).
const express = require("express")
const app = express();
// app.listen(3000)
module.exports = app