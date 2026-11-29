const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { createOrg, getAllOrg, getOrgByID, deleteOrg, editOrg } = require("../Controllers/owner.controllers")



const routes = express.Router()

routes.post("/" ,isLogedIn,authorize("owner") ,createOrg)

routes.get("/",isLogedIn , authorize("owner") ,getAllOrg )


routes.get("/:id" , isLogedIn , authorize("owner"),getOrgByID )

routes.delete("/:id" , isLogedIn , authorize("owner") , deleteOrg )

routes.patch("/:id" , isLogedIn , authorize("owner") , editOrg )




module.exports = {OwnerRoute : routes}