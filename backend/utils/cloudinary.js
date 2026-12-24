import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

//configure the cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadToCloudinary(filePath, folder = "Doctor") {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "image",
    });

    fs.unlinkSync(filePath);
    return result;
  } catch (err) {
     console.error("Cloudinary upload error:",err);
     throw err;
  }
}

//delete
export async function deleteFromCloudinary(publicTd) {
    try {
     if(publicTd)return;
     await cloudinary.uploader.destroy(publicTd);   
    } 
    catch (err) {
     console.error("Cloudinary delate error:",err);
     throw err;
  }
}

export default cloudinary;