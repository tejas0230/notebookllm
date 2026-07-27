import mongoose from "mongoose";
import {unique} from "next/dist/build/utils";

const sourceSchema = new mongoose.Schema({
    type:{
        type:String,
        required:[true,"Please provide a type"],
        unique:false,
    },
    value:{
        type: String,
        required:[true,"Please provide source value"],
    },
    status:{
        type:String,
        required:[true, "Please provide status"]
    },
    title:{
        type:String,
    }
})

const Source = mongoose.models.Source || mongoose.model("Source",sourceSchema);

export default Source;