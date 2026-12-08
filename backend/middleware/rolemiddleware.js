const authorizedrole = (...allowedRoles)=>{
    return(req,res,next)=>{
        if(!req.user){
            return res.status("401").josn({
                success:false,
                message:"Authentication required"
            })
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({
                success:false,
                message:"you don't have permisson to access this resource"
            })
        }
        next()
    }
}

module.exports = authorizedrole