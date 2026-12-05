
const mongoose = require("mongoose")
const { trim } = require("validator")
const TaskSchema = new mongoose.Schema({
  title : {
    type : String,
    required : true,
    trim : true,
    maxLength : 50
  },
  description :{
    type : String,
    trim : true,
    maxLength : 300,
    required : true
  },
  status :{
    type : String,
    enum : ["todo","in-progress","completed"],
    default : "todo"
  },
  priority :{
    type : String,
    enum : ["low","medium","high"]
  },
  organizationId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "organization",
    required: true
  },
  teamId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "team",
    required: true
  },
  assignedTo : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "user",
    required: true
  },
  createdBy : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "user",
    required: true
  },
  dueDate : {
    type : Date
  }
},{timestamps : true})


const Task = mongoose.model("task",TaskSchema)

module.exports = {Task}
