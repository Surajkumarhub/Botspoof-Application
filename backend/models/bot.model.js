import mongoose from "mongoose";

const botSchema=new mongoose.Schema(
    {
        text:{
            type:String,
            required:true
        },
        timestamp:{
            type:Date,
            Default:Date.now
        }
    }
)
const Bot=mongoose.model("bot",botSchema)
export default Bot;