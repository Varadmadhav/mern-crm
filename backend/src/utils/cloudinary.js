import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const ext = file.originalname.split('.').pop().toLowerCase();
    const isRaw = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'zip', 'rar'].includes(ext);
    
    return {
      folder: 'crm_uploads',
      // Since you just enabled "Allow delivery of PDF and ZIP files" in Cloudinary,
      // we can now safely upload documents as 'raw' (the correct way) without hitting the 401 error!
      resource_type: isRaw ? 'raw' : 'auto',
      // Cloudinary needs the extension in the public_id for raw files to retain their format
      public_id: `file_${Date.now()}${isRaw ? '.' + ext : ''}`
    };
  },
});

export const upload = multer({ storage: storage });
export { cloudinary };
