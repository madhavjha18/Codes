import { asyncHandler } from "../utils/asyncHandler.utils.js";
import { ApiError } from "../utils/ApiError.utils.js";
import { User } from "../models/user.models.js";
import { unploadOnCloudinary } from "../utils/cloudinary.utils.js";
import { ApiResponse } from "../utils/ApiResponse.utils.js";
import fs from "fs";
import jwt from "jsonwebtoken";

const options = {
        httpOnly : true, // when httpOnly is true then cookies can be modified from server side only not from frontend
        secure : true,
    }

const generateAccessAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId);

        // we have already created methods for userSchema in user models
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave : false}) // validateBeforeSave is for skipping mongoose schema validation since we know refreshToken field already exists so no need for validation

        return {accessToken, refreshToken};

    } catch (error) {
        throw new ApiError(500,"Error!! Access token and refresh token is not generated")
    }
}

const registerUser = asyncHandler(async (req,res) => {
    // 1. take user credential like username, password from frontend
    // 2. validation for all required field
    // 3. before posting user details check if the user already exist by username or email
    // 4. take avatar and cover image and upload on claudinary
    // 5. after validation post everything on db (create entry on db)
    // 6. from response  make sure it does not give password,refresh token and pii (personality identification information)
    // 7. verify if entry in db created
    // 8. return response 

    const {username,email,fullName,password} = req.body; // req.body has the information user types in frontend

    // console.log(username,email);
    

    // this checks if the required field are empty or not
    if(
        [fullName,password,username,email].some((field) => field?.trim() === "") // syntax for using multiple same if condition in one 
    ){
        throw new ApiError(400, "Error!! All required should not be empty");
    }

    
    // now we upload files on cloudinary
    const avatarLocalPath = req.files?.avatar?.[0]?.path; //avatar[0] gives first property which can be used to get path
    
    // const coverImageLocalPath = req.files?.coverImage[0]?.path;
    
    //Handling coverImageLocalPath
    let coverImageLocalPath = "";
    if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0){
        coverImageLocalPath = req.files.coverImage?.[0].path;
    }
    
    // we find in db if username or email already exists
    const foundDuplicate = await User.findOne({
        $or : [{username}, {email}] // syntax of seaching for username or password- returns first entry if exists
    })

    if(foundDuplicate){
        // found error: when user already exist multer create a copy in local disk but no cleanup is called so we unlink it here
        if(avatarLocalPath)fs.unlinkSync(avatarLocalPath);
        if(coverImageLocalPath)fs.unlinkSync(coverImageLocalPath);
        throw new ApiError(409, "Error!! Email/username already exists")
    }

    //verification for avatar
    if(!avatarLocalPath){
        throw new ApiError(400, "Error!! Avatar is required");
    }
    
    const avatar = await unploadOnCloudinary(avatarLocalPath);
    
    if(!avatar){
        throw new ApiError(500, "Error uploading avatar");
    }

    let coverImage = "";
    if(coverImageLocalPath){
        coverImage = await unploadOnCloudinary(coverImageLocalPath);

        if (!coverImage) {
            throw new ApiError(500, "Error uploading cover image");
        }
    }

    // create entry in db
    const user = await User.create({
        fullName,
        avatar : avatar.url,
        avatarPublicId : avatar.public_id,
        coverImage : coverImage?.url || "",
        coverImagePublicId : coverImage?.public_id || "",
        email,
        password,
        username : username.toLowerCase(),
    })

    const dbEntry = await User.findById(user._id).select(
        "-password -refreshToken"  // syntax for removing password and refresh token from response
    )

    if(!dbEntry){
        throw new ApiError(500, "Error!! there is problem with adding user in Database");
    }

    // sending response
    res.status(201).json(
        new ApiResponse(200,
        dbEntry,
        "Success!! User is added successfully in Database") //this is how we create new object for ApiResponse
    )
})

const loginUser = asyncHandler(async (req,res) => {
    // get username/email and password from req.body
    // handle user check
    // if user exist and password matches allocate refresh token to user and give access token in the form of cookie (send options with response while sending the cookies it restricts frontend modification of tokens)

    const {username, email, password} = req.body;

    // Validating user credentials
    if(!username && !email){
        throw new ApiError(400,"Error!! username or email required!!");
    }

    const existedUser = await User.findOne({
        $or : [{username},{email}]
    })

    if(!existedUser){
        throw new ApiError(404, "Error!! user does not exist, register first!")
    }

    const isPasswordCorrect = await existedUser.isPasswordCorrect(password); // this method is used to check if password matches from the db

    if(!isPasswordCorrect){
        throw new ApiError(401,"Error!! invalid password")
    }

    // Generation of accessToken and refreshToken
    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(existedUser._id)

    // removing field such as password and refreshToken
    const loggedInUser = await User.findById(existedUser._id).select("-password -refreshToken")

    // options is a object which is used to define how cookies are sent

    return res
    .status(200)
    .cookie("accessToken", accessToken,options)
    .cookie("refreshToken", refreshToken, options)
    .json(
        new ApiResponse(200,
        {
            user : loggedInUser, accessToken, refreshToken, // it is only good practice to send it when developing mobile application
        },
        "User LoggedIn successfully")
    )
})

const logoutUser = asyncHandler(async (req,res) => {
     // clear user cookies
     // set refresh token in db as empty or undefined
     
     // since we have exluded refresh token with password from user response therefore we cannot change refreshToken directly

     await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
            refreshToken: 1
        }
        },
        {
            returnDocument : "after"
        }
     ) 

     return res
     .status(200)
     .clearCookie("accessToken", options)
     .clearCookie("refreshToken", options)
     .json(
        new ApiResponse(200, {}, "Logged Out successfully")
     )

})

const refreshAccessToken = asyncHandler(async (req,res) => {
    
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

    if(!incomingRefreshToken){
        throw new ApiError(401,"Error!! Unothorized refresh token")
    }

    const decodedRefreshToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_ACCESS_SECRET);

    const user = await User.findById(decodedRefreshToken._id);

    if(!user){
        throw new ApiError(401,"Error!! Unauthorized access to user");
    }

    if(incomingRefreshToken !== user?.refreshToken){
        throw new ApiError(401, "Error!! Refresh token is invalid or expired");
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id);

    return res
    .status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken", refreshToken, options)
    .json(
        new ApiResponse(200, {accessToken, refreshToken : refreshToken}, "tokens is refreshed successfully!!")
    )
})

const getCurrentUser = asyncHandler(async (req,res) => {
    return res
    .status(200)
    .json(new ApiResponse(200,req.user,"Current user fetched successfully!"))
})

export {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    getCurrentUser,
};