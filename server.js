const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let users = [];
let orders = [];

// REGISTER
app.post("/register",(req,res)=>{
users.push(req.body);
res.send({msg:"ok"});
});

// LOGIN
app.post("/login",(req,res)=>{
let u = users.find(x=>x.email==req.body.email && x.password==req.body.password);
res.send({msg: u ? "success":"fail"});
});

// ORDER
app.post("/order",(req,res)=>{
orders.push({
...req.body,
status:"pending"
});
res.send({msg:"ok"});
});

// GET ORDER
app.get("/orders",(req,res)=>{
res.json(orders);
});
app.post("/update",(req,res)=>{
let {email,status} = req.body;

orders = orders.map(o=>{
if(o.email==email){
o.status = status;
}
return o;
});

res.send({msg:"ok"});
});
app.listen(3000,()=>console.log("GASKEUNN"));
