const express = require("express")
const { isLogedIn } = require("../Middlewares/isLogedIn")
const { authorize } = require("../Middlewares/authorize")
const { getAnalytics ,getAllOrganization } = require("../Controllers/analytics.controller")


const router = express.Router()
router.get("/",isLogedIn , authorize("owner") , getAnalytics)
router.get("/getAllOrgsData",isLogedIn , authorize("owner") , getAllOrganization)




module.exports = {AnalyticsRoute : router}