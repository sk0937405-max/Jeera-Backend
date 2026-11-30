
const { AppError } = require("../Utils/AppError")
const { Team } = require("../Models/Team.schema")
const { default: mongoose } = require("mongoose")
const createTeam =async(req,res)=>{
  const { name} = req.body
  // console.log(req.user)
  if(!name.trim() || name.trim().length >50){
    throw new AppError(400 , "Invaild Name")
  }
  const createTeam = await Team.create({
    name ,
    adminId :req.user._id,
    OrganizationId : req.user.organizationId._id
  })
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
module.exports = {createTeam , getAllTeam ,getTeamById , deleteTeam , updateTeam}