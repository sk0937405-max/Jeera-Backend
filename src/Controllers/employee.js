const { default: mongoose } = require("mongoose")
const { Task } = require("../Models/Task.schema")
const { User } = require("../Models/User.schema")
const { AppError } = require("../Utils/AppError")


const getAllTask = async(req,res)=>{
  console.log(req.user)
  const id = req.user._id
  const alltask = await Task.find({
    assignedTo : id
  })
  // console.log(alltask)
  res.status(200).json({
    data : alltask
  })



}

const getTaskByid = async(req,res)=>{
  const {id} = req.params
  console.log(id)
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  const foundTaskById = await Task.findOne({
    _id : id,
    assignedTo : req.user._id
  })
  console.log(foundTaskById)
  res.status(200).json({
    data : foundTaskById
  })
}
const updateTaskById = async(req,res)=>{
  const {id} = req.params
  const{status} = req.body
  console.log(id)
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new AppError(400 , "Invalid ID")
  }
  if(!status ||! ["todo","in-progress","completed"].includes(status)){
    throw new AppError(400,"Invalid Status")
  }
  const foundTaskById = await Task.findOneAndUpdate({
    _id : id,
    assignedTo : req.user._id
  },
  {
    status
  },
  {
    runValidators : true,
    returnDocument :"after"
  }
 )
 if(!foundTaskById){
  throw new AppError(404 , "Task Not Found")
 }

 res.status(200).json({
  message : "Task Updated",
  data : foundTaskById
 })

}

module.exports = {getAllTask ,getTaskByid ,updateTaskById}