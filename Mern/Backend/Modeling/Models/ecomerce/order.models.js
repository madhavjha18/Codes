import mongoose from "mongoose";
import { Product } from "./product.models";

const orderItemSchema = new mongoose.Schema({
    productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product",
    },
    quantity : {
        type : Number,
        default : 1
    }
})

const orderSchema = new mongoose.Schema({
    orderPrice : {
        type : Number,
        default : 0,
    },
    customer : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    },
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
    },
    orderItems : [orderItemSchema],
    status : {
        type : String,
        enum : ["PENDING", "DELIVERED", "CANCELLED"],
        default : "PENDING",
    },
},{timestamps : true});

export const Order = mongoose.model("Order", orderSchema);