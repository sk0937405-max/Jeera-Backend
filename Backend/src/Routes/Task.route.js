
const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { OrgIsActive } = require("../Middlewares/isOrgIsActive")
const { createTask , getAllTask, getTaskById , deleteTask,updateTask } = require("../Controllers/task")


const routes = express.Router()

routes.post("/tasks/employee/:employeeId" ,isLogedIn ,OrgIsActive , authorize("admin"),createTask )

routes.get("/tasks" , isLogedIn , OrgIsActive , authorize("admin"),getAllTask)

routes.get("/tasks/:id" , isLogedIn , OrgIsActive , authorize("admin"),getTaskById)


routes.delete("/tasks/:id" , isLogedIn , OrgIsActive , authorize("admin"),deleteTask)

routes.patch("/tasks/:id" , isLogedIn , OrgIsActive , authorize("admin"),updateTask)




module.exports = {TaskRoute : routes}



