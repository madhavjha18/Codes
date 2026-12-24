import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


const userSchema = new Schema(
    {
        username : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
            index : true,
        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
        },
        fullName : {
            type : String,
            required : true,
            lowercase : true,
            trim : true,
            index : true,
        },
        avatar: {
            type: String,
            required: true,
        },
        avatarPublicId: {
            type: String,
        },
        coverImage: {
            type: String,
        },
        coverImagePublicId: {
            type: String,
        },
        watchHistory : [
            {
                type : Schema.Types.ObjectId,
                ref : "Video",
            }
        ],
        password : {
            type : String,
            required : [true, "Password is required"],
        },
        refreshToken : {
            type : String,
        },

    },
    {timestamps : true}
)

// this pre middleware converts password to hash it only works when password is added or modified
userSchema.pre("save", async function(){
    if(!this.isModified("password")) {
        return;
        // In modern Mongoose, when using an async middleware, we don't need to use next(). Mongoose automatically handles the returned Promise. 
        //return next(); //alternatively

    }

    this.password = bcrypt.hash(this.password,10);
})


userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password);
}

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id : this._id,
            email : this.email,
            username : this.username,
            fullName : this.fullName,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn : process.env.ACCESS_TOKEN_EXPIRY,
        },

    )
}

userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id : this._id,
        },
        process.env.REFRESH_ACCESS_SECRET,
        {
            expiresIn : process.env.REFRESH_ACCESS_EXPRIRY,
        },
    )
}
export const User = mongoose.model("User",userSchema);