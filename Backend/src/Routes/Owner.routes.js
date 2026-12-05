const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { createOrg, getAllOrg, getOrgByID, deleteOrg, editOrg, createAdmins, getAllAdmin, getAdminByID, activateAdmin, deactivateAdmin } = require("../Controllers/owner.controllers")



const routes = express.Router()
/*
  - Owner APIs For Orgs
*/

routes.post("/" ,isLogedIn,authorize("owner") ,createOrg)
routes.get("/",isLogedIn , authorize("owner") ,getAllOrg )
routes.get("/:id" , isLogedIn , authorize("owner"),getOrgByID )
routes.delete("/:id" , isLogedIn , authorize("owner") , deleteOrg )
routes.patch("/:id" , isLogedIn , authorize("owner") , editOrg )

/*
  - Owner APIs For Admin
*/

routes.post("/organization/:id/admin" , isLogedIn , authorize("owner") , createAdmins)
routes.get("/organization/:id/admin" , isLogedIn , authorize("owner") ,getAllAdmin)
routes.get("/admin/:id/" , isLogedIn , authorize("owner") ,getAdminByID)
routes.patch("/admin/:id/" , isLogedIn , authorize("owner") ,activateAdmin)
routes.delete("/admin/:id/" , isLogedIn , authorize("owner") ,deactivateAdmin)




module.exports = {OwnerRoute : routes}