import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
    
    title : {
        type : String,
        required : true,
    },
    complete : {
        type : Boolean,
        default : false
    },
    createdby : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    },
    subTodos : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "SubTodo",
        }
    ]
},{timestamps: true});

export const todo = mongoose.model("todo",todoSchema);