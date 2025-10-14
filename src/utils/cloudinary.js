import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import fs from "fs"; // It helps in read write file 


dotenv.config();


cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET  
});



const uploadOnCloudinary = async (localFilePath)=>{
    try{
        if(!localFilePath) return null;
        //UPLOAD THE FILE ON CLOUDINARY
        const result = await cloudinary.uploader.upload(localFilePath, {
            resource_type : "auto",
        });


        try{
            fs.unlinkSync(localFilePath);
        }catch(_){

        }
        //console.log("File is uploaded on cloudinary", result.url || result.secure_url);
        return result;
    }catch(error){
        try {
            if(localFilePath) fs.unlinkSync(localFilePath)
        } catch (_) {}
        //remove the locally saved temporay  file as the upload operation got failed 
        return null
    }
};



// Extract Cloudinary public_id from a secure URL
const extractPublicIdFromUrl = (assetUrl)=>{
    try{
        if(!assetUrl) return null;
        const url = new URL(assetUrl);
        // pathname example: /image/upload/v1700000000/folder/name.jpg
        const segments = url.pathname.split("/").filter(Boolean);
        const filtered = [];
        for(const segment of segments){
            if(segment === "image" || segment === "video" || segment === "raw" || segment === "upload" || /^v\d+$/i.test(segment)){
                continue;
            }
            filtered.push(segment);
        }
        if(filtered.length === 0) return null;
        const last = filtered.pop();
        const lastWithoutExt = last.replace(/\.[^./]+$/, "");
        filtered.push(lastWithoutExt);
        return filtered.join("/");
    }catch(_){
        return null;
    }
};


// Delete an asset by its Cloudinary public_id
const deleteFromCloudinaryByPublicId = async (publicId, resourceType = "image")=>{
    try{
        if(!publicId) return { result: null, error: "public_id is required" };
        const result = await cloudinary.uploader.destroy(publicId, {
            resource_type: resourceType,
            invalidate: true
        });
        return { result };
    }catch(error){
        return { result: null, error: error?.message || String(error) };
    }
};


// Convenience: delete by full asset URL
const deleteFromCloudinaryByUrl = async (assetUrl, resourceType = "image")=>{
    const publicId = extractPublicIdFromUrl(assetUrl);
    if(!publicId) return { result: null, error: "Could not derive public_id from URL" };
    return await deleteFromCloudinaryByPublicId(publicId, resourceType);
};

    
export { uploadOnCloudinary, extractPublicIdFromUrl, deleteFromCloudinaryByUrl, deleteFromCloudinaryByPublicId }