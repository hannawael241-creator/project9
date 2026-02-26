import mongoose from "mongoose";

export const notesSchema = new mongoose.Schema({
    title: {
        type:String ,
         required :true,
         validate: {
            validator: v => v !== v.toUpperCase(),
            message: "Title must not be all uppercase"
         }
        },
    content: {type:String , required :true},
    userId :{
        type: mongoose.Types.ObjectId,
        ref : "User",
        required:true
    }
},
 { timestamps: true });

 export const noteModel = mongoose.model("Note",notesSchema)