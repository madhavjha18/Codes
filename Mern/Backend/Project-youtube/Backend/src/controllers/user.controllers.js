import { asyncHandler } from "../utils/asyncHandler.utils.js";
import { ApiError } from "../utils/ApiError.utils.js";
import { User } from "../models/user.models.js";
import { unploadOnCloudinary } from "../utils/cloudinary.utils.js";
import { ApiResponse } from "../utils/ApiResponse.utils.js"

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

    // we find in db if username or email already exists
    const foundDuplicate = await User.findOne({
        $or : [{username}, {email}] // syntax of seaching for username or password- returns first entry if exists
    })

    if(foundDuplicate){
        throw new ApiError(409, "Error!! Email/username already exists")
    }

    // now we upload files on cloudinary
    const avatarLocalPath = req.files?.avatar[0]?.path; //avatar[0] gives first property which can be used to get path

    // const coverImageLocalPath = req.files?.coverImage[0]?.path;

    //Handling coverImageLocalPath
    let coverImageLocalPath = "";
    if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0){
        coverImageLocalPath = req.files.coverImage[0].path;
    }

    //verification for avatar
    if(!avatarLocalPath){
        throw new ApiError(400, "Error!! Avatar is required");
    }
    
    const avatar = await unploadOnCloudinary(avatarLocalPath);
    
    if(!avatar){
        throw new ApiError(400, "Error!! Avatar is required");
    }

    let coverImage = "";
    if(coverImageLocalPath){
        coverImage = await unploadOnCloudinary(coverImageLocalPath);
    }

    // create entry in db
    const user = await User.create({
        fullName,
        avatar : avatar.url,
        coverImage : coverImage?.url || "",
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

export {registerUser};