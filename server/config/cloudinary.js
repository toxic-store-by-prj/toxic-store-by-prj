const cloudinary = require("cloudinary").v2;


// ======================================
// CLOUDINARY CONFIGURATION
// ======================================

cloudinary.config({

  cloud_name:
    process.env.CLOUDINARY_CLOUD_NAME,

  api_key:
    process.env.CLOUDINARY_API_KEY,

  api_secret:
    process.env.CLOUDINARY_API_SECRET,

});




// ======================================
// CHECK CONFIG
// ======================================

if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {

  console.error(
    "❌ Cloudinary configuration missing"
  );

}





module.exports = cloudinary;