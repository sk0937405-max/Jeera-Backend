
const { AppError } = require("../Utils/AppError")
const { Team } = require("../Models/Team.schema")
const { default: mongoose } = require("mongoose")
const { User } = require("../Models/User.schema")
const bcrypt = require("bcrypt")
const validator = require("validator")
const createTeam =async(req,res)=>{
  const { name} = req.body
  // console.log(req.user)
  if(!name.trim() || name.trim().length >50){
    throw new AppError(400 , "Invaild Name")
  }
  console.log(req.user._id)
  const createTeam = await Team.create({
    name ,
    adminId :req.user._id,
    OrganizationId : req.user.organizationId._id
  })
  console.log(createTeam)
  // console.log(req.user.organizationId._id)
  res.status(201).json({
    message : "team created",
    data : createTeam
  })


} 
const getAllTeam = async (req,res)=>{
  const OrgId = req.user.OrganizationId
  const foundteam = await Team.find(OrgId)
  console.log(foundteam)
  res.status(200).json({
    data : foundteam
  })
}
const getTeamById = async (req, res) => {
  const { id } = req.params;
//   console.log("Team ID:", id);
// console.log("User Organization:", req.user.organizationId);
// console.log("Organization ID:", req.user.organizationId._id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(400, "Invalid Team ID");
  }

  const foundTeam = await Team.findOne({
    _id: id,
    OrganizationId: req.user.organizationId._id
  });
  // console.log(foundTeam)

  if (!foundTeam) {
    throw new AppError(404, "Team not found");
  }

  res.status(200).json({
    success: true,
    data: foundTeam
  });
};
const deleteTeam = async(req,res)=>{
  const {id} = req.params
  if(!id){
    throw new AppError(400 , "Invalid Id")
  }

  const foundteam = await Team.findById({
    _id : id,
    OrganizationId : req.user.organizationId._id
  })
  console.log(foundteam)
  if(!foundteam){
    throw new AppError(404 , "Team does't exists")
  }
 foundteam.isActive = false
await foundteam.save()
res.status(200).json({
  message : "Team Deleted Successfully",
  
})




}
const updateTeam = async(req,res)=>{
  const {name , isActive} = req.body
   const {id} = req.params
   if(!name.trim() || name.trim().length >50){
    throw new AppError("Invalid Name")
   }
  if(!id){
    throw new AppError(400 , "Invalid Id")
  }

  const foundteam = await Team.findOne({
    _id : id,
    OrganizationId : req.user.organizationId._id
  })
  if(!foundteam){
    throw new AppError(404 , "Team does't exists")
  }
 foundteam.isActive = true
 foundteam.name = name
await foundteam.save()
res.status(200).json({
  message : "Team Updated Successfully",
  data : foundteam 
  
})

}








const createEmployee = async(req,res)=>{
  const{teamId} = req.params
  if(!mongoose.Types.ObjectId.isValid(teamId)){
    throw new AppError(400,"Invalid Id")
  }
  const foundTeam = await Team.findOne({
    _id : teamId,
    OrganizationId : req.user.organizationId._id
  })
  if(!foundTeam){
    throw new AppError(404 , "Team Not Found")
  }


  const {name , password , email  } = req.body 
  if(!name.trim() || name.trim().length > 50 || name.trim().length <2){
    throw new AppError(400 , " Invalid Name")
  }
  if(!validator.isEmail(email)){
    throw new AppError(400,"Invalid Email")
  }
  if(!validator.isStrongPassword(password)){
    throw new AppError(400 , "Please Inter Strong Password")
  }

  const hashPassword = await bcrypt.hash(password , 10)
  const createEmployee = await User.create(
    {
      name ,
      email ,
      password : hashPassword ,
      role: "employee" , 
      organizationId : req.user.organizationId._id ,
      teamId : teamId
    }
  )
  res.status(201).json({
    message : "Employee ID Created",
    data : createEmployee

  })
}

const getAllEmpoloyee = async (req,res)=>{
  const {teamId} = req.params
  if(!mongoose.Types.ObjectId.isValid(teamId)){
    throw new AppError(400,"Invalid TeamId")
  }
  console.log(req.user.organizationId._id)
  const foundEmployee = await User.find({
    teamId : teamId,
    organizationId : req.user.organizationId._id
  })
  console.log(foundEmployee)
  if(!foundEmployee){
    throw new AppError(404,"User Not Forund")
  }
  res.status(200).json({
    message : "Done",
    data : foundEmployee
  })

}

const updateEmpoloyee = async(req,res)=>{
   const {employeeId} = req.params
  if(!mongoose.Types.ObjectId.isValid(employeeId)){
    throw new AppError(400 , "Invalid Id")
  }
  const foundEmployee = await User.findOne({
    _id : employeeId,
    organizationId : req.user.organizationId._id
  })
  console.log(foundEmployee)
  if(!foundEmployee){
    throw new AppError(404 , "User Does't Exists..")
  }
  const {teamId , isActive} = req.body

  foundEmployee.isActive = isActive
  foundEmployee.teamId = teamId
  await foundEmployee.save()
  res.status(201).json({
    message : "Update Successfully",
    data : foundEmployee
  })
  

}

const deleteEmployee = async(req,res)=>{
  const {employeeId} = req.params
  if(!mongoose.Types.ObjectId.isValid(employeeId)){
    throw new AppError(400 , "Invalid Id")
  }
  const foundEmployee = await User.findOne({
    _id : employeeId,
    organizationId : req.user.organizationId._id
  })
  console.log(foundEmployee)
  if(!foundEmployee){
    throw new AppError(404 , "User Does't Exists..")
  }
  foundEmployee.isActive = false
  await foundEmployee.save()
  res.status(200).json({
    message : "User Deleted"
  })
}


module.exports = {
  
  createTeam , 
  getAllTeam ,
  getTeamById , 
  deleteTeam , 
  updateTeam , 
  createEmployee,
  getAllEmpoloyee,
  updateEmpoloyee,
  deleteEmployee
}
