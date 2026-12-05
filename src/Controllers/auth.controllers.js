const { User } = require("../Models/User.schema");
const { AppError } = require("../Utils/AppError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const logInOwner =  async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new AppError(400, "Testing My Error");
        }

        const foundUser = await User.findOne({ email });

        if (!foundUser) {
            throw new AppError(404, "User does't Exists...");
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            foundUser.password
        );

        if (!isPasswordCorrect) {
            throw new AppError("Invalid Credentials");
        }

        const token = await jwt.sign(
            { id: foundUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "3d" }
        );

        res.status(200).cookie("token",token,{
          maxAge : 24*60*60*1000,
          httpOnly : true,
          sameSite : "strict",
          // secure : true

        }).json({
            msg: "User Logged in",
            data: foundUser
        });

    } catch (error) {
        res.status(400).json({
            err: error.message
        });
    }
}


const logoutOwner =  (req, res) => {
    // .cookie("token", null)
    res.clearCookie("token").json({
        msg: "User logged out"
    });
}

const getMyProfile =  async(req,res)=>{
  const {email ,name , isActive , role} = req.user
  res.json({
    message : "ok",
    data : {email ,name , isActive , role}
  })

}


module.exports = {logInOwner , logoutOwner , getMyProfile}