import mongoose, { mongo } from "mongoose";

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        default : 0,
    },
    productImage : {
        type : String,
        required : true,
    },
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true,
    },
    stock : {
        type : Number,
        default : 0,
    },
    seller : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    }
},{timestamps : true});

export const Product = mongoose.model("Product", productSchema);