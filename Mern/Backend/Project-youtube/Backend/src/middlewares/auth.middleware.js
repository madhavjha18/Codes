import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.utils.js";
import { asyncHandler } from "../utils/asyncHandler.utils.js";
import jwt from "jsonwebtoken";

export const verifyJwt = asyncHandler(async (req,_,next) => { // here 'res' is replaced by '_' because res is not used
   try {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", ""); // format of token is "Bearer <token>" therefore we have to remove "Bearer " to get actual token
    
    if(!token){
         throw new ApiError(401,"Error!! Unauthorized request");
    }
 
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
 
    const user = await User.findById(decodedToken?._id).select("-password -refreshToken");
 
    if(!user){
         throw new ApiError(401, "Error!! Invalid Access Token")
    }
 
    req.user = user;
    next();
   } catch (error) {
    throw new ApiError(401, error?.message || "Error!! Authorization failed")
   }
})