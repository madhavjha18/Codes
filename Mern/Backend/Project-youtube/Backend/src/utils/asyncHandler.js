// handling async with Promise, this too is higherorder function
const asyncHandler = (requestHandler) => {
    return (req,res,next) => {
        Promise.resolve(requestHandler(req,res,next))
        .catch((error) => {
            next(error);
        })
    };
};


export {asyncHandler};





/*

// Higher order function(higher order function is that which accept another function as parameter) with arrow function
const asyncHandler = (requestHandler) => async (req,res,next) => {
    try {
        await requestHandler(req,res,next);
    } catch (error) {

        // we can potentially create another middleware for handling error and handle it in errorHandler by 
        // next(error);
        res.status(error.code || 500).json({
            success : false,
            message : error.message,
        })
    }
}

export {asyncHandler};

*/