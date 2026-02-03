import mongoose from "mongoose";
import mongooseUniqueValidator from "mongoose-unique-validator";

const userSchema = new mongoose.Schema({
    _id:Number,
    name:{
        type: String,
        required: [true,"Enter Name"],
        trim: true,
    },
    email:{
        type: String,
        required: [true,"Enter Email"],
        trim: true,
        unique: true,
        lowercase: true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter Valid Email"]
    },
    password:{
        type: String,
        required: [true,"Enter Password"],
        trim: true,
        minlength: 6,
        maxlength: 100
    },
    mobile:{
        type: Number,
        trim: true,
        maxlength: 10,
        match: [/^[6-9]\d{9}$/, "Enter Valid Mobile Number"]
    },
    address:{
        type: String,
        trim: true,
    },
    city:{
        type: String,
        trim: true,
        lowercase: true
    },
    gender:{
        type: String,
    },
    role:{
        type: String,
        default:"student"
    },
    status:{
        type:Number,
        default:0
    },
    info:{
        type:String
    },
    verificationToken:{
        type:String
    },
    profileImage: {
        type: String,
        default: ""
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
},
{
    timestamps: true    //createdAt     //updatesAt auto create
});

// apply unique validator plugin...
userSchema.plugin(mongooseUniqueValidator);

// create and export model...
const userSchemaModel = mongoose.model("user_collections",userSchema);
export default userSchemaModel;