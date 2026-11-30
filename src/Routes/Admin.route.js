const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { OrgIsActive } = require("../Middlewares/isOrgIsActive")

const { createTeam, getAllTeam, getTeamById, deleteTeam ,updateTeam } = require("../Controllers/admin.comtrolles")
const routes = express.Router()

routes.post("/team",isLogedIn ,OrgIsActive,authorize("admin"),createTeam)
routes.get("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),getTeamById)

routes.get("/team",isLogedIn ,OrgIsActive,authorize("admin"),getAllTeam)
routes.delete("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),deleteTeam)
routes.patch("/team/:id",isLogedIn ,OrgIsActive,authorize("admin"),updateTeam)







module.exports = {AdminRouter : routes}