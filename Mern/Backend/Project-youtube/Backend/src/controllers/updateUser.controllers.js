import { asyncHandler } from "../utils/asyncHandler.utils.js";
import { ApiError } from "../utils/ApiError.utils.js";
import { ApiResponse } from "../utils/ApiResponse.utils.js";
import { User } from "../models/user.models.js";

const deleteFromCloudinary = async (public_id) => {
    try {
        if (!public_id) return null;

        const result = await cloudinary.uploader.destroy(public_id);

        return result;
    } catch (error) {
        console.log("Error while deleting file from Cloudinary:", error);
        return null;
    }
};

const updatePassword = asyncHandler(async (req,res) => {
    const {oldPassword, newPassword} = req.body;

    const user = await User.findById(req.user?._id);

    if(!user){
        throw new ApiError(404, "Error!! User not found")
    }

    const isPasswordCorrect = user.isPasswordCorrect(oldPassword);

    if(!isPasswordCorrect){
        throw new ApiError(401, "Error!! Incorrect password");
    }

    user.password = newPassword;
    await user.save()

    res
    .status(200)
    .json(new ApiResponse(200, {}, "Password is changed successfully"))

})

const updateUsername = asyncHandler(async (req,res) => {
    const {newUsername} = req.body;

    const existedUsername = await User.findOne({username : newUsername});

    if(existedUsername){
        throw new ApiError(409,"Error!! This Username already exist");
    }

   const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                username: newUsername
            }
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-password -refreshToken");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    res
    .status(200)
    .json( new ApiResponse(200, {}, "Username is successfully changed"));

})

const updateEmail = asyncHandler(async(req,res) => {
    const {newEmail} = req.body;

    const existedEmail = await User.findOne({email : newEmail});

    if(existedEmail){
        throw new ApiError(401,"Error!! This email is already taken");
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                email : newEmail
            }
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-password -refreshToken");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    res
    .status(200)
    .json( new ApiResponse(200, {}, "Email is successfully changed"));

})

const updateFullName = asyncHandler(async(req,res) => {
    const {newFullName} = req.body;

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullName : newFullName
            }
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-password -refreshToken");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    res
    .status(200)
    .json( new ApiResponse(200, {}, "FullName is successfully changed"));

})


const changeAvatar = asyncHandler(async(req,res) => {

    const user = await User.findById(req.user?._id)
    if(!user){
        throw new ApiError(404, "User not found")
    }

    const oldAvatarPublicId = user.avatarPublicId;

    const avatarLocalPath = req.files?.avatar?.[0]?.path;

    if(!avatarLocalPath){
        throw new ApiError(400, "Error!! Avatar is required");
    }
    
    const avatar = await unploadOnCloudinary(avatarLocalPath);
    
    if(!avatar){
        throw new ApiError(400, "Error!! Avatar is required");
    }

    user.avatar = avatar.url;
    user.avatarPublicId = avatar.public_id;
    await user.save();

    if(oldAvatarPublicId){
        await deleteFromCloudinary(oldAvatarPublicId);
    }

    res
    .status(200)
    .json(new ApiResponse(200,{},"Avatar is changed successfully"));

})

const changeCoverImage = asyncHandler(async(req,res) => {
    const user = await User.findById(req.user?._id);

    if(!user){
        throw new ApiError(404, "User not found")
    }

    const oldCoverImagePublicId = user.coverImagePublicId;
    
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
    
    let coverImage = "";
    if(coverImageLocalPath){
        coverImage = await unploadOnCloudinary(coverImageLocalPath);

        if (!coverImage) {
            throw new ApiError(500, "Error uploading cover image");
        }
    }
    
    user.coverImage = coverImage?.url || ""
    user.coverImagePublicId = coverImage?.public_id || "";
    await user.save();
    
    if(oldCoverImagePublicId){
        await deleteFromCloudinary(oldCoverImagePublicId)
    }

    res
    .status(200)
    .json(new ApiResponse(200, {}, "CoverImage is updated"))

})

export {
    updatePassword,
    updateUsername,
    updateEmail,
    updateFullName,
    changeAvatar,
    changeCoverImage,
}