
const environment={};

environment.staging={
     port:3000,
     enVName:'staging',
     secretKey:'hshshshshs40540984'
}

environment.production={
      port:5000,
      enVName:'production',
      secretKey:'dljfsljfkdjfjijeri34393!!%&&'
}


const currentEnvironment=typeof process.env.NODE_ENV==='string'?process.env.NODE_ENV:'staging';

const environmentToExport=
typeof environment[currentEnvironment]==='object'?environment[currentEnvironment]:environment.staging;

module.exports=environmentToExport;