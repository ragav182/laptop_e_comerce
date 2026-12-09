const User = require("../models/user")

const getuserprofile = async(req,res)=>{
    try{
        const user = await User.findById(req.user.id)
            .select("-password")
        
        if(!user){
            return res.status(404).json({
                success: false,
                message: "user not fiund"
            })
        }
        return res.status(200).json({
            success: true,
            message: "user data fetched",
            data: user
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

const updateuserprofile = async(req,res,next)=>{
    try{
        const {name,email,age} = req.body
        const update = {}

        if(name !== undefined){
            update.name=name
        }
        if(email !== undefined){
            update.email=email
        } 
        if(age !== undefined){
            update.age=age
        }
        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"Invalid feilds"
            })
        }

        const updateuser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateuser){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"User updated successfully",
            data: updateuser
        })
    }catch(error){
        next(error)
    }
}

module.exports = {getuserprofile,updateuserprofile}