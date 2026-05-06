const db = require('../configuration/connection')
const bcrypt =require('bcryptjs')
const session =require('express-session')


//============register user =============
exports.signup = async (req,res)=>{
try {
const {name,email,phone,password} = req.body
if (!name || !email || !phone || ! password) {
return res.json({error:"all field are required"}).status(400)    
}
if (isNaN(phone)) {
return res.json({error:"phone number must be digit only"}).status(400)    
}
const [emailcheck] = await db.execute("SELECT * FROM user_tb WHERE email = ?",[email])
if (emailcheck.length>0) {
return res.json({error:"email already taken try to use other one"}).status(409)    
}
const rgx = /[A-Z]/
const strong = rgx.test(password)
if (!strong) {
return res.json({error:"password is weak. It must contain capital letter"}).status(400)    
}
const hashedpassword = bcrypt.hashSync(password,10)
const sql = "INSERT INTO `user_tb`(`name`, `email`, `phone`, `password`) VALUES (?,?,?,?)"
await db.execute(sql,[name,email,phone,hashedpassword])
return res.json({message:"user registred successfully"}).status(201)    
} catch (error) {
 return res.json({error:error.message}).status(400)   
}
}
// ========= update user ============
exports.update = async (req,res)=>{
try {
const {name,email,phone,password} = req.body
const {id} = req.params
const sql = "UPDATE `user_tb` SET `name`=?,`email`=?,`phone`=?,`password`=? WHERE id=?"
const rxp = /[A-Z]/
const strong = rxp.test(password)
const [emailcheck] = await db.execute("SELECT * FROM user_tb WHERE email = ?",[email])
if (emailcheck.length>0) {
return res.json({error:"email already taken try to use other one"}).status(409)    
}
if(!strong){
return res.json({message:"password is weak. It must contain capital letter!"}).status(400)
}
const hashedpassword = bcrypt.hashSync(password,10)
const [update] = await db.execute(sql,[name,email,phone,hashedpassword,id])
if (update.affectedRows===0) {
return res.json({message:"user to update is not available!"}).status(204)
}
return res.json({message:"user updated successfully"}).status(200)
} catch (error) {
return res.json({error:error.message}).status(500)   
}
}

// ================ get user ===============

exports.getuser = async (req,res)=>{
try {
const sql = "SELECT * FROM `user_tb`"
const [user] = await db.execute(sql)
if (user.affectedRows ===0) {
return res.json({error:""}).status(204)   
}
return res.json(user).status(200)
} catch (error) {
return res.json({error:error.message}).status(500)   
}
}

//=============get single user ===========

exports.get1user = async (req,res)=>{
try {
const {id} = req.params
const sql = "SELECT * FROM `user_tb` WHERE id =?"
const [user] = await db.execute(sql,[id])
if (user.affectedRows ===0) {
return res.json({error:"user selected not available"}).status(204)   
}
res.json(user).status(200)
} catch (error) {
return res.json({error:error.message}).status(500)   
}
}

//==============delete user===========
exports.deluser = async (req,res)=>{
try {
const {id} = req.params
const sql ="DELETE FROM `user_tb` WHERE id =?"
const [user] = await db.execute(sql,[id])
if (user.affectedRows ===0) {
return res.status(204).json({error:"user to delete not available"})   
}
res.json({message:"user removed successfully"}).status(200)
} catch (error) {
res.json({error:error.message}).status(500)
}
}
//============login============


exports.login = async (req,res)=>{
try {
const {email,password} = req.body   
if (!email || !password) {
return res.json({error:"all field are required"}).status(400)
}
const sql = "SELECT * FROM `user_tb` WHERE email = ?"
const [user] = await db.execute(sql,[email])    
if (user.length ===0) {
return res.json({error:"email not found, please register first!"}).status(404)    
}
const validpassword = bcrypt.compareSync(password,user[0].password)
if (!validpassword) {
return res.json({error:"invalid password!"}).status(401)    
}
req.session.user = user[0]
return res.json({message:"login successful",user:user[0]}).status(200)    
} catch (error) {
return res.json({error:error.message}).status(500)    
}   
}

//=============logout================
exports.logout = (req,res)=>{
try {   
if (!req.session.user) {
return res.json({error:"you are not logged in!"}).status(401)       
}
res.clearCookie('connect.sid')  
req.session.destroy()
return res.json({message:"logout successful!"}).status(200)
} catch (error) {
return res.json({error:error.message}).status(500)    
}
}   

