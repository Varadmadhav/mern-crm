export const uploadFile = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // The file is automatically uploaded to Cloudinary by multer-storage-cloudinary
    // and the url is available in req.file.path
    res.status(200).json({
      message: 'File uploaded successfully',
      url: req.file.path,
      name: req.file.originalname,
      size: req.file.size,
      type: req.file.mimetype,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
