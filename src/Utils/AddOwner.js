const bcrypt = require("bcrypt")
const { User } = require("../Models/User.schema")


const AddUser =(name , email , password,role)=>{
   bcrypt.hash(password,10).then((hashedPassword)=>{
  User.create({
    name,
    email ,
    password : hashedPassword ,
    role 

  })
})

}

module.exports = {AddUser}