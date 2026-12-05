const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { OrgIsActive } = require("../Middlewares/isOrgIsActive")
const { authorize } = require("../Middlewares/authorize")
const { getAllTask ,getTaskByid , updateTaskById } = require("../Controllers/employee")


const routes = express.Router()

routes.get("/tasks",isLogedIn , OrgIsActive,authorize("employee"),getAllTask)

routes.get("/tasks/:id",isLogedIn , OrgIsActive,authorize("employee"),getTaskByid)

routes.patch("/tasks/:id",isLogedIn , OrgIsActive,authorize("employee"),updateTaskById)



module.exports = {EmployeeRoute : routes}