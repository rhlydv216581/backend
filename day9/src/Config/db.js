const mongoose = require('mongoose');
const connectdb = async () => {
    try {
        await mongoose.connect("uri/crud");
        console.log(" it is conneted to db ");
        
    } catch (error) {
        console.log("the error is",error);
        
    }
}
module.exports = connectdb
