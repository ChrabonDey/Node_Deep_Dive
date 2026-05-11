
const crypto=require('crypto');
const environment=require('./environments')
const utilities={};


utilities.parseJSON=(jsonString)=>{
         let output;
         try{
                 output=JSON.parse(jsonString)
         }catch{
                output={};
         }
         return output;
}
utilities.hash=(str)=>{
        if(typeof(str)==='string' && str.length>0){
             let hash=crypto.createHmac('cHa26',environment.secretKey).update(str).digest('hex');
             return hash;
        }else{
            return false;
        }
}

module.exports=utilities;