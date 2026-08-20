import express from 'express';

import {
  getFiles,
  getDeveloperFiles,
  createFile,
  deleteFile
} from '../controllers/fileController.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(authMiddleware);

// All files
router.get('/', getFiles);

// Files visible to developers
router.get('/developer', getDeveloperFiles);

// Upload file
router.post('/', createFile);

// Delete file
router.delete('/:id', deleteFile);

export default router;