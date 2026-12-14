import { asyncHandler } from "../utils/asyncHandler.utils.js";

const registerUser = asyncHandler(async (req,res) => {
    res.status(200).json({
        message : "I think everything looks good chief!"
    })
})

export {registerUser};