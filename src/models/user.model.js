import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {type:String , requied:true },
    email : {type:String , requied:true , unique:true},
    password : {type:String , requied:true },
    phoneNumber : {type:String , requied:true },
    age : {type:Number , Min:18 , Max:60}

},{ timestamps: true });

export const userModel = mongoose.model("User",userSchema);