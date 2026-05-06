const db = require ('../configuration/connection')

// register event ==========

exports.addevent = async (req,res)=>{
try {
const {title,description,location,u_id} = req.body
if (!title|| !description || !location || !u_id) {
return res.json({error:"event must have all required field"}).status(400)   
}
if (!u_id) {
return res.json({error:"please fill user id to know who is requesting!!"}).status(400)    
}
const sql = "INSERT INTO `event_tb`(`title`, `description`, `location`,`u_id`) VALUES (?,?,?,?)"
await db.execute(sql,[title,description,location,u_id])
return res.json({message:"event created successfully"}).status(201)
} catch (error) {
return res.json({error:error.message}).status(400)   
}
}
// ===========get all event ================
exports.getevent= async (req,res)=>{
try {
const sql = "SELECT * FROM `event_tb`"
const [affected] = await db.execute(sql)
if (affected.affectedRows===0) {
return res.json({error:"No event registred yet"}).status(204)   
}
res.json(affected).status(200)
} catch (error) {
return res.status(500).json({error:error.message})   
}
}
//============get single event ===========
exports.getsingleevent = async (req,res)=>{
try {
const {u_id} = req.params
const sql = "SELECT * FROM `event_tb` WHERE u_id = ?"
const [row]=await db.execute(sql,[u_id])
res.json(row).status(200)
} catch (error) {
return res.status(500).json({error:error.message})   
}
}

//=========update event====================

exports.updateevent = async (req,res)=>{
try {
const {title,description,location} = req.body
const {u_id} = req.params
const sql = "UPDATE `event_tb` SET `title`=?,`description`=?,`location`=? WHERE u_id =?"
const [affected] = await db.execute(sql,[title,description,location,u_id])
if (affected.affectedRows===0) {
return res.json({message:"event to update not available"}).status(400)    
}
res.json({message:"event updated successfully"}).status(200)
} catch (error) {
return res.status(500).json({error:error.message})   
}
}
// ==============delete events==========

exports.delevent = async (req,res)=>{
try {
const {u_id} = req.params
const sql = "DELETE FROM `event_tb` WHERE u_id =?"
const [affected] = await db.execute(sql,[u_id])
if (affected.affectedRows ===0) {
return res.status(204).json({error:"event to delete not available"})   
}
res.json({message:"event deleted successfully"}).status(200)
} catch (error) {
return res.status(500).json({error:error.message})   
}
}