import mongoose from "mongoose";
const url = "mongodb://localhost:27017/SmartStudyPlanner";

// connection method...
mongoose.connect(url).then(()=>{
    console.log("Database Connected Successfully");
}).catch((err)=>{
    console.log(err);
});