import { v2 as cloudinary } from "cloudinary";

// cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "duzaootux",
  api_key: process.env.CLOUDINARY_API_KEY || "485935928177819",
  api_secret:
    process.env.CLOUDINARY_API_SECRET || "1iH54ABxRkwANF2aQN9RLU1PSKY",
});

// upload method for file

export const uploadToCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    if (response) {
      console.log("file uploaded successfully", response);
    }

    return response;
  } catch (err) {
    console.log("cloudinary", err);
    return null;
  }
};
