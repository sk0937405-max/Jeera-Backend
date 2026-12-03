const  mongoose  = require("mongoose")
const { AppError } = require("../Utils/AppError")
const { User } = require("../Models/User.schema")
const { Task } = require("../Models/Task.schema")

const createTask = async(req,res)=>{
  // console.log(req.user)

  const {employeeId} = req.params
  if(!mongoose.Types.ObjectId.isValid(employeeId))
  {
    throw new AppError(400 , " Invalid ID")
  }
  const foundUser = await User.findOne({
    _id : employeeId,
    organizationId : req.user.organizationId._id
  })
  console.log(foundUser)
  if(!foundUser){
    throw new AppError(404 , "User Doest Exists")
  }

  const {title,description,status,priority,} = req.body

  if(!title||!title.trim() || title.trim().length >100){
    throw new AppError(400 , "Invalid Title")
  }
  if(!description || !description.trim() || description.trim().length >300){
    throw new AppError(400 , "Invalid description")
  }
  if(!status||!status.trim() ||! ["todo","in-progress","completed"].includes(status.trim())){
    throw new AppError(400,"Invalid Status")
  }

  if(!priority || !priority.trim() ||!["low","medium","high"].includes(priority.trim())){
    throw new AppError(400,"Invalid Priority")
  }
  console.log("Employee ID:", employeeId);
console.log("Found User:", foundUser);
console.log("Employee Team ID:", foundUser.teamId);
  const createTask = await Task.create({
    title,
    description,
    status,
    priority,
    organizationId :req.user.organizationId._id,
    teamId: foundUser.teamId,
    assignedTo : employeeId,
    createdBy : req.user._id
  })
  res.status(201).json({
    message : "Task Created",
    data : createTask
  })
  
}

const getAllTask = async (req,res)=>{
  console.log(req.user)

  const getAllTask = await Task.find({
    organizationId : req.user.organizationId._id
  })
  res.status(200).json({
    message : "All Task",
    data : getAllTask
  })
}


const getTaskById = async (req,res)=>{
  const {id} = req.params
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  const getTaskById = await Task.findOne({
    _id : id,
    organizationId : req.user.organizationId._id
  })
  res.status(200).json({
    message : "Done",
    data : getTaskById
  })

  
}


const deleteTask = async(req,res)=>{
  const {id} = req.params
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")

  }
  const deleteTask  = await Task.findByIdAndDelete({
    _id : id,
    organizationId : req.user.organizationId._id
  })

  res.status(200).json({
    message : "Task Deleted",
    data : deleteTask
  })
}


const updateTask = async(req,res)=>{

  const {id} = req.params

  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  const {title , description , status , priority , assignedTo , teamId}= req.body
  
  if(!title||!title.trim() || title.trim().length >100){
    throw new AppError(400 , "Invalid Title")
  }
  if(!description || !description.trim() || description.trim().length >300){
    throw new AppError(400 , "Invalid description")
  }
  if(!status||!status.trim() ||! ["todo","in-progress","completed"].includes(status.trim())){
    throw new AppError(400,"Invalid Status")
  }

  if(!priority || !priority.trim() ||!["low","medium","high"].includes(priority.trim())){
    throw new AppError(400,"Invalid Priority")
  }

   if(!mongoose.Types.ObjectId.isValid(assignedTo)){
    throw new AppError(400,"Invalid Assigned")
  }
   if(!mongoose.Types.ObjectId.isValid(teamId)){
    throw new AppError(400,"Invalid teamId")
  }
  
  const foundUser = await User.findById(assignedTo)
  if(!foundUser){
    throw new AppError(404,"User Not Found")
  }

  const updateTask = await Task.findOneAndUpdate({
    _id : id,
    organizationId : req.user.organizationId._id
  },{
    title , 
    description ,
    status ,
    priority,
    teamId : assignedTo.teamId,
    assignedTo,


  },{
    runValidators : true,
    returnDocument: "after"
  })

  if(!updateTask){
    throw new AppError(404 , "Task Not Found")
  }

  res.status(200).json({
    message : "Update Task",
    data : updateTask
  })


}
module.exports = {createTask ,getAllTask,getTaskById ,deleteTask ,updateTask}