const jwt = require('jsonwebtoken');
const { model } =require('mongoose');
module.exports =(req,res,next)=>{
    const header =req.headers.authorization || '';
    const token =header.startsWith('Bearer ')?header.slice(7):null;
    if(!token) return res.status(401).send("in")
    try{
        const decode = jwt.verify(token || token,"dev_secret_change_me")
        req.user = decode;
        next();
    }catch(error){
        return res.status(401).send("Invalid or expired token")
    }
    }
    
