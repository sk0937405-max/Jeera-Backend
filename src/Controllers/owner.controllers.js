const  mongoose  = require("mongoose")
const { Organization } = require("../Models/Organization.schema")
const { AppError } = require("../Utils/AppError")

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


module.exports = {createOrg , getAllOrg , getOrgByID,deleteOrg , editOrg}