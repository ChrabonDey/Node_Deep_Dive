
const handler={};

handler.notFoundHandler=(requestProperties,callback)=>{
   callback(404,{
        message:"This is a not found"
       })
}

module.exports=handler;