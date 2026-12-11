import mongoose from "mongoose";

const otpScheme= new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required"]},
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Users",
            required:[true,"User is required"]

        },
        otpHash:{
            type:String,
            required:[true,"Otp hash is required"]
        },
       
    }
    ,{
        timestamps:true


    })

const otpModel= mongoose.model("Otps",otpScheme);
export default otpModel;