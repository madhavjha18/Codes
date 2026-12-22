import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.utils.js";
import { asyncHandler } from "../utils/asyncHandler.utils.js";
import jwt from "jsonwebtoken";

export const verifyJwt = asyncHandler(async (req,_,next) => {
   try {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");
 
    if(!token){
         throw new ApiError(401,"Error!! Unauthorized request");
    }
 
    const decodedtoken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
 
    const user = await User.findById(decodedtoken._id).select("-password -refreshToken");
 
    if(!user){
         throw new ApiError(401, "Error!! Invalid Access Token")
    }
 
    req.user = user;
    next();
   } catch (error) {
    throw new ApiError(401, error?.message || "Error!! Authorization failed")
   }
})