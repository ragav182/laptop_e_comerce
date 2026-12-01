const User = require("../models/user")
const bcrypt = require("bcrypt")

const registerUser = async (req, res) => {
    try {
        const { username, email, password, age } = req.body
        if (!username || !password || !email || !age){
            return res.status(400).json({
                success: false,
                message: "all feilds are require"
            })
        }
        
        const existnguser = await User.findOne({email})
        if (existnguser) {
            return res.status(409).json({
                success: false,
                message: "email already exist",
                data: email
            })
        }

        const hasedpassword = await bcrypt.hash(password,10);
        const user = await User({
            name,
            email,
            password: hasedpassword,
            age
        })
        
        await user.save()
        res.status(200).json({
            success: true,
            message: "data stored successfully",
            data: user
        })
    }catch(error){
        if (error.message === "Validation Error"){
            return res.status(400).json({
                succes: false,
                message: error.message
            })
        }
        if (error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email not valid"
            })
        }
        res.status(500).json({
            success: false,
            message: "registration failed",
            data: error
        })
    }
    
}

    const loginuser = async (req,res) =>{
        try{
            const {email,password}=req.body;
            const user = await User.findOne({email})
            if (!user){
                return res.status(400).json({
                    success: false,
                    message: "user not found"
                })
            }
            
            const validPassword = await bcrypt.hash(password,10);
            if (!validPassword){
                return res.status(400).json({
                    success: false,
                    message: "password not matched"
                })
            }
            return res.status(200).json({
                success: true,
                message: "login Successfully",
                ldata: {
                    name:user.name,
                    email:user.email,
                    id:user._id,
                    password:user.password,
                    age:user.age
                }
            })
        }catch(error){
            return res.status(500).json({
                success: false,
                message: "login failed"
            })
        }
    }
    
    const getusers =async (req,res)=>{
        try{
            const users = await users.find().select("-password")
            res.status(200).json({
                success: true,
                message: "Data fetched",
                data: users
            })
        }catch(error){
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

module.exports = { registerUser, loginuser , getusers}