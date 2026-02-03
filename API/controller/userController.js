import '../models/connection.js';
import userSchemaModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import rs from 'randomstring';
import bcrypt from 'bcrypt';
import sendMail from './email.controller.js';
import crypto from 'crypto';

// ---------- REGISTRETION API ----------
export var save = async (req,res)=>{
    try{
        let userList = await userSchemaModel.find();
        let len = userList.length;
        let _id = len==0 ? 0 : userList[len-1]._id+1;

        // generate verification token...
        const token = crypto.randomBytes(32).toString("hex");
        
        const hashedPassword = await bcrypt.hash(req.body.password,10);
        const { confirmPassword, ...restBody } = req.body;

        let user = {
            ...restBody,
            _id:_id,
            password: hashedPassword,
            role:"student",
            status:0,
            info: new Date(),
            verificationToken: token
        };
        
        await userSchemaModel.create(user);
        // verification link...
        const verifyLink = `http://localhost:3001/user/verify/${token}`;

        // SEND A MAIL...
        await sendMail(user.email, verifyLink, "VERIFY_EMAIL");

        res.status(200).json({"msg": "user Registered Successfully, Please verify your email."});
    } catch (err) {
        if (err.name === "ValidationError" && err.errors.email) {
            res.status(400).json({ message: "Email already exists ❌" });
        }
        else {
            res.status(500).json({ message: "User Not Registered ❌" });
        }
    }
}


// ---------- EMAIL VERIFICATION API ----------
export const verifyEmail = async (req, res) =>{
    try {
        const user = await userSchemaModel.findOne({
            verificationToken: req.params.token
        });
        if (!user) {
            return res.status(400).json({msg: "Invalid Link"});
        }
        user.status = 1;
        user.verificationToken = "";
        await user.save();  // update record
        res.redirect("http://localhost:3000/aboutus");
    } catch (err) {
        res.status(500).json({msg: "Server Error"});
    }
}


// ---------- LOGIN API ----------
export var login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Step 1: FIND VERIFIED USER...
        const user = await userSchemaModel.findOne({email:email,status:1});

        if (!user) {
            return res.status(404).json({msg:"Login Unsuccessfull"});
        }

        // Step 2: COMPARE HASHED PASSWORD...
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(404).json({msg:"Login Unsuccessfull"});
        }

        // step 3: GENERATE TOKEN
        const payload = {email:user.email};
        const key = rs.generate();
        const token = jwt.sign(payload, key);

        res.status(200).json({token:token, userDetail:user});

    } catch (err) {
        res.status(500).json({msg:"Error in Login"});
    }
};


// ---------- FETCHING API ----------
export var fetch = async (req,res)=>{
    try{
        let condition = req.query;
        let userDetail = await userSchemaModel.find(condition);
        
        if (userDetail.length > 0) {
            const formattedData = userDetail.map(stu => ({
                ...stu._doc,
                info: new Date(stu.info).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                })
            }));
            res.status(201).json(formattedData);
        }
        else {
            res.status(404).json({"reasult":"User Not Found"});
        }
    } catch (err) {
        res.status(500).json({"msg":"Error in Fetching"});
    }
}


// ---------- UPDATE API ----------
export var update = async (req,res)=>{
    try{
        const condition = req.query;
        const updateDetail = req.body;
        const userDetail = await userSchemaModel.find(condition);

        if(userDetail.length>0){
            // update...
            const update_user = await userSchemaModel.updateMany(condition,{$set:updateDetail});
            if(update_user){
                res.status(200).json({"msg":"user Updated Successfully"});
            }
            else{
                res.status(500).json({"msg":"user Not Updated"});
            }
        }
        else{
            res.status(404).json({"error":"user Detail Not Found"});
        }
    }
    catch(err){
        res.status(500).json({"msg":"Error in Updationg"});
    }
}


// ---------- DELETE API ----------
export var deleteuser = async (req,res)=>{
    try{
        const condition = req.query;
        const user = await userSchemaModel.find(condition);

        if(user.length>0){
            // delete...
            const delete_user = await userSchemaModel.deleteMany(condition);
            if(delete_user){
                res.status(200).json({"msg":"user Deleted Successfully"});
            }
            else{
                res.status(500).json({"msg":"user Not Deleted"});
            }
        }
        else{
            res.status(404).json({"error":"user Detail Not Found"});
        }
    }
    catch(err){
        res.status(500).json({"msg":"Error in Deleting"});
    }
}


// ---------- FORGOTPASSWORD API ----------
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // 1️⃣ check email
    if (!email) {
        return res.status(400).json({ msg: "Email is Required" });
    }

    // 2️⃣ find user
    const user = await userSchemaModel.findOne({ email });
    if (!user) {
        return res.status(404).json({ msg: "User not Found" });
    }

    // 3️⃣ generate token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // 4️⃣ save hashed token in DB
    user.resetPasswordToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    // 5️⃣ token expiry (15 min)
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    // reset password link
    const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

    // send mail
    await sendMail(user.email, resetLink, "RESET_PASSWORD");

    res.status(200).json({
        msg: "Password reset link sent to your email"
    });

  } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
  }
};


// ---------- RESET PASSWORD API ----------
export const resetPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const token = req.params.token;

    // 1️⃣ VALIDATIONS...
    if (!password) {
      return res.status(400).json({ msg: "Password is Required" });
    }

    // 2️⃣ HASH INCOMING TOKEN(same way as forgot password)
    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    // 3️⃣ FIND USER WITH VELID TOKEN...
    const user = await userSchemaModel.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
        return res.status(400).json({ msg: "Invalid or expired token" });
    }

    // 4️⃣ HASH PASSWORD BEFORE STORING...
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;

    // 5️⃣ CLEAR RESET TOKEN FIELDS...
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({ msg: "Password reset successful" });

  } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
  }
};


// ---------- CHANGE PASSWORD API ----------
export const changePassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    if (!email || !oldPassword || !newPassword) {
      return res.status(400).json({ msg: "All Fields are Required" });
    }

    const user = await userSchemaModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // ✅ COMPARE OLD PASSWORD...
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid old password" });
    }

    // ✅ HASH NEW PASSWORD...
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    await user.save();

    res.status(200).json({ msg: "Password Changed Successfully ✅" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
};


// ---------- UPLOAD PROFILE PICTURE API ----------
export const uploadProfile = async (req, res) => {
    try {
        const { studentId } = req.body;
        console.log(req.file);
        if (!req.file) {
            return res.status(400).json({
                msg: "No file uploaded"
            });
        }
        const imagePath = req.file.filename;
            await userSchemaModel.updateOne (
            { _id: studentId },
            { profileImage: imagePath }
        );
  
        res.json ({
            msg: "Profile Image Updated",
            image: imagePath
        });
  
    } catch (err) {
        console.log(err);
        res.status(500).json({
            msg: "Upload Failed"
        });
    }
};