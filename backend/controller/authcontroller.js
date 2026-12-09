const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async(req,res)=>{
    try{
        const {name,email,password,age,role}=req.body
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"Email already exist."
            })
        }
        const hashpassword = await bcrypt.hash(password,10)

        const user = new User({
            name,
            email,
            password:hashpassword,
            age,
            role
        })
        await user.save()

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data:{
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                sellerApproved: user.sellerApproved
            }
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Registration failed",
            data: error.message
        })
    }
}

const loginUser = async(req,res)=>{
    try{
        const {email,password}=req.body
        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({
                success:false,
                message:"user not found"
            })
        }
        if(!validPassword){
            return res.status(401).json({
                success:false,
                message:"Password not matched"
            })
        }
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env,JWT_SECERT,
            {
                expiresIn:"1d"
            }
        )
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token:token,
            data:{
                id:user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role,
                sellerApproved: user.sellerApproved
            }
        })
    }catch(error){
        return res.status(500).json({
            success: false,
            message:"login failed"
        })
    }
}
module.exports = {registerUser,loginUser}