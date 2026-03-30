const express = require("express"); 
const app = express(); 
app.get("/api/message", (req,res)=>{ 
res.json({message:"Full Stack Application Running"}); 
}); 
 
app.listen(3000, ()=>{ 
console.log("Server running on port 3000"); 
});