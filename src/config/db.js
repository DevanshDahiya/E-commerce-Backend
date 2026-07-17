const mongoose = require("mongoose") ;

const connectToDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI) ;
        console.log(`MongoDB is connected successfully : ${conn.connection.host}`) ;
    }
    catch(e){
        console.error(e) ;
        process.exit(1) ; // exits process with failure 
    }
};

module.exports = connectToDB  ; 