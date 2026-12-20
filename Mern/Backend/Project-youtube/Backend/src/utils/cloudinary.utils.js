import {v2 as cloudinary} from "cloudinary";
import { log } from "console";
import fs from "fs"; // fs stands for file system

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const unploadOnCloudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type : "auto"
        })

        // console.log("File is uploaded successfully !!", response.url);
        fs.unlinkSync(localFilePath); // to unlink from local disk
        return response;
        
    } catch (error) {
        fs.unlinkSync(localFilePath); // removes the locally saved temperary file as the upload operation failed

        return null;
    }
}

export {unploadOnCloudinary};