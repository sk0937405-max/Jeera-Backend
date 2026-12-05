const { AppError } = require("../Utils/AppError")

const OrgIsActive = async(req,res,next)=>{
 
    if(!req.user.organizationId.isActive){
    throw new AppError(403 , "Organization Inactive")
    }
    next()


  

}

module.exports = {OrgIsActive}