const  mongoose  = require("mongoose")
const { Organization } = require("../Models/Organization.schema")
const { AppError } = require("../Utils/AppError")
const validator = require("validator")
const bcrypt= require("bcrypt")
const {User} = require ("../Models/User.schema")


const createOrg =  async(req,res)=>{
  const {name , isActive} = req.body
  console.log(name)
  if(!name.trim() || name.trim().length >100){
    throw new AppError(400 , "Invalid Name")
  }

  const CreateOrg = await Organization.create({
    name , 
    isActive,
    createdBy : req.user._id
  })

  res.status(201).json({
    message : "Organization Created",
    data : CreateOrg
  })
  
}

const getAllOrg =   async(req,res)=>{
  const {skip , limit} = req.query
  const data  = await Organization.find().limit(limit).skip(skip*limit)
  res.status(200).json({
    data : data
  })

}

const getOrgByID =  async(req,res)=>{
  const {id} = req.params
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400,"Invalid ID")
  }

  const data = await Organization.findById(id)
  if(!data){
    throw new AppError(404,"Organization Not found")
  }

  res.status(200).json({
    data : data
  })
}

const deleteOrg = async(req,res)=>{
  const {id} = req.params
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }

  const data = await Organization.findByIdAndUpdate(id ,{isActive : false},{returnDocument : "after"})
  if(!data){
    throw new Error(404 , "Organization does't Exists..")
  }

  res.status(200).json({
    message : "Organization Deleted",
    data : data
  })
}

const editOrg = async(req,res)=>{
  const {id} = req.params
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }

  const{name , isActive}=req.body
  if(!name.trim() || name.trim().length >100){
    throw new AppError(400 , "Invalid Name")
  }

  const data = await Organization.findByIdAndUpdate(id ,{isActive : true} , {returnDocument : "after" , runValidators : true})
  if(!data){
    throw new Error(404 , "Organization does't Exists..")
  }

  res.status(200).json({
    message : "Organization Activated",
    data : data
  })
}

const createAdmins = async(req,res)=>{
  const {id} = req.params
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  const {email , name , password} = req.body

  if(!validator.isEmail(email)){
    throw new AppError(400 , `${email} is not a valid email`)
  }
  if(!validator.isStrongPassword(password)){
    throw new AppError(400 , `${password} is not strong password`)
  }
  if(!name.trim() || name.trim().length <2 ){
    throw new AppError(400, "Invalid Name")
  }




  const foundOrg = await Organization.findById(id)
  if(!foundOrg){
    throw new AppError(404 , "Organization does't exists.. ")
  }

  if(!foundOrg.isActive){
    throw new AppError(400,"Organization Inactive")
  }

  const hashPassword = await bcrypt.hash(password , 10)

  const createdAdmin = await User.create({
    name ,
    email ,
    password : hashPassword,
    role : "admin",
    organizationId : id,
    isActive : foundOrg.isActive

  })

  res.status(201).json({
    data : createdAdmin,
    message : foundOrg.isActive ? `Admin created under org ${foundOrg.name}` :
    `Admin created under org ${foundOrg.name} which is currently inactive`
  })
}


const getAllAdmin = async(req,res)=>{
  const {id} = req.params
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  const foundOrg = await Organization.findById(id)
  if(!foundOrg){
    throw new AppError(404 , "Organization does't exists.. ")
  }

  const foundAdmins = await User.find({organizationId : foundOrg._id , role : "admin"})
  if(!foundAdmins){
    throw new AppError(404,"Admin does't exists..")
  }

  res.status(200).json({
    data : foundAdmins,
    message : foundOrg.isActive ? `Organization ACTIVATE` : `Organization INACTIVATE`

  })


}

const getAdminByID = async(req,res)=>{
  const{id} = req.params
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid Admin ID")
  }
  console.log(id)
  const foundUser = await User.findById(id)
  if(!foundUser){
    throw new AppError(404,"User does't exists..")
  }

  const foundOrg = await Organization.findById(foundUser.organizationId)
  console.log(foundOrg)

  res.status(200).json({
    data : foundUser,
    message : foundOrg.isActive ?`Organization ACTIVE` :`Organization INACTIVE`
  })
}

const activateAdmin = async(req,res)=>{
  const {id} = req.params
 
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400,"Invalid ID")
  }
  const foundUser = await User.findById(id)
  if(!foundUser){
    throw new AppError(404,"User does't exists..")
  }


  foundUser.isActive = true
  foundUser.save()

  res.status(201).json({
    data : foundUser,
    message : `${foundUser.name} update successfully`
  })
}
const deactivateAdmin = async(req,res)=>{
  const {id} = req.params
 
  if(!id || !mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400,"Invalid ID")
  }
  const foundUser = await User.findById(id)
  if(!foundUser){
    throw new AppError(404,"User does't exists..")
  }


  foundUser.isActive = false
  foundUser.save()

  res.status(201).json({
    data : foundUser,
    message : `${foundUser.name} deactivated successfully`
  })
}

module.exports = {createOrg , getAllOrg , getOrgByID,deleteOrg , editOrg ,createAdmins ,getAllAdmin , getAdminByID ,activateAdmin ,deactivateAdmin}