/*
 Title:Uptime monitoring Application
 Description:A restful Api to monitor up or down time of user defined links
 Author:Chrabon Dey Sarker
 Date:9/05/2026
 */


 const http=require('http');

 const {handleReqRes}=require('./helpers/handleReqRes')
 const environment=require('./helpers/environments')
 const data=require('./lib/data')

 //app object-module scaffolding
 const app={};


//TODO 

// data.create('test','newFile',{'name':'Bangladesh','language':'Banglali'},(err)=>{
//   console.log(`error was`,err)
// })

// data.read('test','newFile',(err,data)=>{
//   console.log(err,data);
// })
// data.update('test','newFile',{'name':'England','language':'Banglali'},(err)=>{
//   console.log(err);
// })


data.delete('test','newFile',(err)=>{
  console.log(err);
})





 app.createServer=()=>{
     const server=http.createServer(app.handleReqRes);
     server.listen(environment.port,()=>{
        console.log(`environment variable is ${process.env.NODE_ENV}`)
         console.log(`listening to port number ${environment.port}`)
     })
 }

   //Handle Request Response

 app.handleReqRes=handleReqRes


 app.createServer();