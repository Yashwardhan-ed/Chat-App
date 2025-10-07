import { v2 as cloudinary } from "cloudinary";
import path from 'path'

async function uploadToCloud(file) {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key: process.env.CLOUD_API_KEY,
      api_secret: process.env.CLOUD_API_SECRET,
    });
    const result = await cloudinary.uploader.upload(file, {
      resource_type: "auto",
    });

    return result.secure_url;
  } catch (error) {
    console.error(error);
  }
}

// Upload from a buffer (memory) by converting to data URI
export async function uploadBufferToCloud(buffer, mimetype = 'image/jpeg') {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key: process.env.CLOUD_API_KEY,
      api_secret: process.env.CLOUD_API_SECRET,
    });

    const base64 = buffer.toString('base64')
    const dataUri = `data:${mimetype};base64,${base64}`

    const result = await cloudinary.uploader.upload(dataUri, {
      resource_type: 'auto',
    })

    return result.secure_url
  } catch (error) {
    console.error('Cloud upload error:', error)
    throw error
  }
}

export default uploadToCloud