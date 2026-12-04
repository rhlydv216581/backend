const mongoose = require('mongoose');
const connectdb = async () => {
    try {
        await mongoose.connect("mongodb+srv://ry7426306_db_user:xZOyTx6TT5VWdI03@cluster0.ifjaivj.mongodb.net/crud");
        console.log(" it is conneted to db ");
        
    } catch (error) {
        console.log("the error is",error);
        
    }
}
module.exports = connectdb