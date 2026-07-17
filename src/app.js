const express = require("express") ;
const helmet = require("helmet") ;
const rateLimit = require("express-rate-limit") ;
const mongoSanitize = require("express-mongo-sanitize") ;
const app = express() ;

// secuirty middleware 
app.use(helmet()) ;
app.use(mongoSanitize()) ;


// Rate limiting 
const limiter = rateLimit({
    windowMs : 15*60*1000 , // 15 min 
    max:100 ,
});

app.use(express.json()) ;

// Routes will go her 
app.get("/" , (req , res)=>{
    res.json({
        message : "E-commerce API running" , 
    });
});

module.exports = app   ; 


