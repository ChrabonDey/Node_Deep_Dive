
const data=require('../../lib/data')
const {hash}=require('../../helpers/utilities')

const handler = {};

handler.userHandler = (requestProperties, callback) => {
  const acceptedMethod = ["get", "post", "put", "delete"];

  if (acceptedMethod.indexOf(requestProperties.method) > -1) {
    handler._users[requestProperties.method](requestProperties, callback);
  } else {
    callback(405);
  }
  callback(200, {
    message: "This is a user url",
  });
};
handler._users = {};

handler._users.post = (requestProperties, callback) => {
      const firstName =
  typeof requestProperties.body.firstName === "string" &&
  requestProperties.body.firstName.trim().length > 0
    ? requestProperties.body.firstName.trim()
    : false;

const lastName =
  typeof requestProperties.body.lastName === "string" &&
  requestProperties.body.lastName.trim().length > 0
    ? requestProperties.body.lastName.trim()
    : false;

const phone =
  typeof requestProperties.body.phone === "string" &&
  requestProperties.body.phone.trim().length === 11
    ? requestProperties.body.phone.trim()
    : false;

// password validation
// minimum 8 characters
// at least 1 uppercase, 1 lowercase, 1 number, 1 special character

const password =
  typeof requestProperties.body.password === "string" &&
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/.test(
    requestProperties.body.password
  )
    ? requestProperties.body.password
    : false;

// terms and condition validation
// must be true

const termsAndCondition =
  typeof requestProperties.body.termsAndCondition === "boolean" &&
  requestProperties.body.termsAndCondition === true
    ? true
    : false;



    if(firstName && lastName && phone && termsAndCondition){
         //make sure that user doesn't already exist
        data.read('users',phone,(err,user)=>{
            if(err){
                 //next work
                const userObject={
                     firstName,
                     lastName,
                     phone,
                     password:hash(password),
                     termsAndCondition

                };
                //store the user to db
                 data.create('users',phone,userObject,(err)=>{
                         if(!err){
                             callback(200,{
                                message:'User was created successfully'
                             })
                         }else{
                            callback(500,{'error':'Could not create user!'})
                         }
                 })
            }else{
                 callback(500,{
                     'error':"There was an err in server side"
                 })
            }
        })
    }else{
        callback(400,{
            error:"You have a problem in your request"
        })
    }
       
};
handler._users.get = (requestProperties, callback) => {};
handler._users.put = (requestProperties, callback) => {};
handler._users.delete = (requestProperties, callback) => {};

module.exports = handler;
