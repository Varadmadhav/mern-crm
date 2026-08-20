import express from 'express';
import { uploadFile } from '../controllers/uploadController.js';
import { upload } from '../utils/cloudinary.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', authMiddleware, upload.single('file'), uploadFile);

export default router;
