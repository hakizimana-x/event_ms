exports.isloggedin = (req,res,next)=>{
if (req.session.user) {
next()      
} else {
return res.json({error:"you are not logged in!"}).status(401)   
}   
}