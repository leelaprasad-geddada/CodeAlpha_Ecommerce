const mysql = require("mysql2");

const db = mysql.createConnection({

host:"localhost",

user:"abstract-programmer",

password:"example-password",

database:"ecommerence"

});

db.connect((err)=>{

if(err){

console.log(err);

}else{

console.log("MySQL Connected Successfully");

}

});

module.exports=db;
