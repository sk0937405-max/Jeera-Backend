
const express = require("express");

// const validator = require("validator");

const {isLogedIn}= require("../Middlewares/isLogedIn");
const { logInOwner, logoutOwner, getMyProfile } = require("../Controllers/auth.controllers");

const router = express.Router();


// router.post("/signin", async (req, res) => {
//     try {
//         const { name, role, password, email } = req.body;

//         if (!validator.isStrongPassword(password)) {
//             throw new Error("Please Enter Strong password");
//         }

//         if (!name) {
//             throw new Error("Please Enter Valid Name");
//         }

//         if (!role) {
//             throw new Error("Please Enter Valid Role");
//         }

//         if (!email) {
//             throw new Error("Please Enter Valid Email");
//         }

//         if (!password) {
//             throw new Error("Please Enter Valid Password");
//         }

//         const hashPassword = await bcrypt.hash(password, 10);

//         const CreateUser = await User.create({
//             name,
//             role,
//             password: hashPassword,
//             email
//         });

//         res.status(201).json({
//             msg: "User Created Successfully",
//             data: CreateUser
//         });

//     } catch (error) {
//         res.status(400).json({
//             err: error.message
//         });
//     }
// });

router.post("/login",logInOwner);

router.post("/logout",logoutOwner);


router.get("/me" , isLogedIn ,getMyProfile)

module.exports = ({ UserRouter: router });
