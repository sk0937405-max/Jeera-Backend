const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { OrgIsActive } = require("../Middlewares/isOrgIsActive")

const { 
  createTeam,
  getAllTeam, 
  getTeamById, 
  deleteTeam ,
  updateTeam ,
  createEmployee,
  getAllEmpoloyee,
  updateEmpoloyee,
  deleteEmployee  
} = require("../Controllers/admin.comtrolles")
const routes = express.Router()


/*
 - Admin Routes
*/
routes.post("/team",isLogedIn ,OrgIsActive,authorize("admin"),createTeam)
routes.get("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),getTeamById)
routes.get("/team",isLogedIn ,OrgIsActive,authorize("admin"),getAllTeam)
routes.delete("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),deleteTeam)
routes.patch("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),updateTeam)

/*
- Admin API's for EMPLOYEES
*/

routes.post("/teams/:teamId/employee" , isLogedIn , OrgIsActive , authorize("admin") , createEmployee)
routes.get("/teams/:teamId/employee" , isLogedIn , OrgIsActive , authorize("admin") , getAllEmpoloyee)
routes.patch("/employee/:employeeId" , isLogedIn , OrgIsActive , authorize("admin") , updateEmpoloyee)
routes.delete("/employee/:employeeId" , isLogedIn , OrgIsActive , authorize("admin") ,deleteEmployee)





module.exports = {AdminRouter : routes}