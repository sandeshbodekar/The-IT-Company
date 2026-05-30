const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary-v2');
 
cloudinary.config({
    cloud_name: process.env.KEY_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "Wanderlust_DEV",
    allowed_format:  ["jpeg", "png", "jpg", ] // supports promises as well
   },
});

module.exports= {cloudinary, storage};