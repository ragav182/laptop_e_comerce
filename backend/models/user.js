const mongoose = require("moongose")
const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: [3,"Name should minimum 3 characters"]
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password:{
        type: Number,
        required: true,
        minlength:[8,"password should be minimum 8 characters"]
    },
    role:{
        type: String,
        enum:["buyer","seller"],
        default:"buyer"
    },
    sellerApproved:{
        type: Boolean,
        default: false
    }

})