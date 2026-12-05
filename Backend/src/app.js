require("dotenv").config()
const express = require("express")
const { default: mongoose } = require("mongoose")
const Mongoose = require("mongoose")
//  const { AddUser } = require("./Utils/AddOwner")
const cp = require("cookie-parser")
const { UserRouter } = require("./Routes/UserAuth")
const cors = require("cors")
const {  OwnerRoute } = require("./Routes/Owner.routes")
const { AdminRouter } = require("./Routes/Admin.route")
const {TaskRoute} = require("./Routes/Task.route")
const {EmployeeRoute} = require("./Routes/Employee.route")
const { AnalyticsRoute } = require("./Routes/Analytics.routers")



const app = express()
app.use(cors({
  origin : "https://localhost:5173/",
  credentials : true
}))
app.use(express.json())
app.use(cp())  
app.use("/api/auth",UserRouter)
app.use("/api/Owner",OwnerRoute)
app.use("/api/admin",AdminRouter)
app.use("/api/admin",TaskRoute)
app.use("/api/Employee",EmployeeRoute)
app.use("/api/analytics",AnalyticsRoute)




Mongoose.connect(process.env.DB_URL).then(()=>{
  console.log("DataBase Connected")
  //AddOwner("Rahul Khanna" , "rk@gmail.com","Rkhanna@123")
  //  AddUser("Rahul Khanna" , "rk@gmail.com","Rkhanna@123","owner")
   
  const port = process.env.port
  app.listen(port , ()=>{
    console.log(`server runing on port ${port}`)
  })
}).catch((error)=>{
  console.log(`Database connection Failed ${error.message});
  }`)
})


