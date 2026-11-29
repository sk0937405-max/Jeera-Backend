require("dotenv").config()
const express = require("express")
const { default: mongoose } = require("mongoose")
const Mongoose = require("mongoose")
const { AddUser } = require("./Utils/AddOwner")
const cp = require("cookie-parser")
const { UserRouter } = require("./Routes/UserAuth")
const cors = require("cors")
const {  OwnerRoute } = require("./Routes/Owner.routes")


const app = express()
app.use(cors())
app.use(express.json())
app.use(cp())  
app.use("/api/auth",UserRouter)
app.use("/api/Owner",OwnerRoute)




Mongoose.connect(process.env.DB_URL).then(()=>{
  console.log("DataBase Connected")
  // AddOwner("Rahul Khanna" , "rk@gmail.com","Rkhanna@123")
  //  AddUser("Rahul Khannaa" , "rka@gmail.com","Rkhanna@123","admin")
   
  const port = process.env.port
  app.listen(port , ()=>{
    console.log(`server runing on port ${port}`)
  })
}).catch((error)=>{
  console.log(`Database connection Failed ${error.message});
  }`)
})


app.use((err , req,res,next)=>{
  res.status(err.status).json({
    message : err.message
  })
})