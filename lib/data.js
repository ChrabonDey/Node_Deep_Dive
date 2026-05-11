//dependencies
const fs = require("fs");
const path = require("path");

const lib = {};

//base directory of the data folder

lib.baseDir = path.join(__dirname, "/../.data/");

//write data to file

lib.create = function (dir, file, data, callback) {
  //open file for writing
  fs.open(
    lib.baseDir + dir + "/" + file + ".json",
    "wx",
    function (err, fileDescriptor) {
      if (!err && fileDescriptor) {
        //convert this data into string
        const stringData = JSON.stringify(data);

        //write data to file and then close it
        fs.writeFile(fileDescriptor, stringData, function (err) {
          if (!err) {
            fs.close(fileDescriptor, function (err) {
              if (!err) {
                callback(false);
              } else {
                callback("Error closing the new file!");
              }
            });
          } else {
            callback("Error writing to new file");
          }
        });
      } else {
        callback(err);
      }
    },
  );
};

//read data

lib.read = function (dir, file, callback) {
  fs.readFile(`${lib.baseDir + dir}/${file}.json`, "utf8", (err, data) => {
    callback(err, data);
  });
};
//update data
lib.update=function(dir,file,data,callback){
   //file open for writing
   fs.open(`${lib.baseDir + dir}/${file}.json`,'r+',function (err,fileDescriptor){
        if(!err && fileDescriptor){
           //convert the data to string
           const stringData=JSON.stringify(data);
           
           //truncate the file
           fs.ftruncate(fileDescriptor,(err)=>{
              if(!err){
                  //write to the file 
                  fs.writeFile(fileDescriptor,stringData,function(err){
                     if(!err){
                          fs.close(fileDescriptor,(err)=>{
                            if(!err){
                                callback('Error closing file');
                            }else{
                               callback('Error closing file!')
                            }
                          })
                     }else{
                           callback('Error writing to file')
                     }
                  })
              }else{
                  callback('Error truncating file')
              }
           })
        }else{
           console.log(`Error updating.File may not exist`)
        }
   })
}

lib.delete=function (dir,file,callback){
  //unlink
     fs.unlink(`${lib.baseDir + dir}/${file}.json`,(err)=>{
          if(!err){
             callback(false);
          }else{
            callback(`Error deleting file`)
          }
     })
}

module.exports = lib;
