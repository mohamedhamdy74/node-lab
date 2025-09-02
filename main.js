const fs=require('fs')

fs.readFile("./db.json","utf-8",(err,d)=>{
const db=JSON.parse(d);
console.log(db);
const http=require("http")
const server=http.createServer((req,res)=>{
    let arr=req.url.split("/")
    res.setHeader("Content-Type","application/json")
    if(req.url=="/products"){
        res.write(JSON.stringify(db))
   }
   else if(arr[1]=="products"&&arr.length==3){
        let index=arr[2]-1
        if(index>=db.length){
            res.write("not found")
        }
        else{
            res.write(JSON.stringify(db[index]))
        }
    }
   else{
    res.write("err")
   }
   res.end()
})
server.listen(5000,()=>{
    console.log("hello from server");
    
})
})
// let db=require('./db.json');
