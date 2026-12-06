const express = require('express')
const app  = express()
const cors = require('cors');
const port = process.env.PORT||8000
app.use(cors());
app.use(express.json())
app.get('/',(req,res)=>{
    res.send('Hello from users world')
})

const users = [{id:1,name:'jhon doe',email:'jhon@gmail.com'},
{id:2,name:'bakir',email:'bakir@gmail.com'},
{id:3,name:'rahul',email:'rahul@gmail.com'}]
app.get('/users',(req,res)=>{
    res.send(users);
})
app.post('/users',(req,res)=>{
    console.log("data in backend:",req.body);
    const newUser = req.body;
    newUser.id = users.length+1;
    users.push(newUser);
    res.send({success:true,data: newUser , message:"user added successfully"});
})

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})