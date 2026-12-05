const mongoose = require("mongoose")
// const { Organization } = require("./Organization.schema"

const teamSchema = new mongoose.Schema({
  name : {
    type : String,
    required : true,
    trim : true,
    maxLength : 50
  },
  OrganizationId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "Organization",
    required : true,
    immutable  : true
  },
  adminId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true,
    immutable : true
  },
  isActive : {
    type : Boolean,
    default : true
  }

},{timestamps : true})

teamSchema.index({OrganizationId : 1 ,name : 1},{unique : true})
const Team = mongoose.model("Team" , teamSchema)

module.exports = {Team}