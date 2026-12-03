import mongoose from "mongoose"


const addressSchema = new mongoose.Schema({
    addressLine1 : {
        type : String,
        required : true,
    },
    addressLine2 : {
        type : String,
        required : true,
    },
    landmark : {
        type : String
    },
    city : {
        type : String,
        required : true,
    },
    pincode : {
        type : String,
        required : true
    },
    mobileNumber : {
        type : String,
        required : true
    }
});

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        lowercase : true,
        unique : true,
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    },
    mobileNumber : {
        type : String,
        required : true,
        unique : true,
    },
    address : [addressSchema],
},{timestamps : true});

export const User = mongoose.model("User", userSchema);