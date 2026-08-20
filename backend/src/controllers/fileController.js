import File from '../models/File.js';
import { Project } from '../models/Project.js';
import mongoose from 'mongoose';

export const getFiles = async (req, res) => {
  try {
    const { projectId, uploadedBy } = req.query;

    const query = {};

    if (projectId) {
      query.projectId = projectId;
    }

    if (uploadedBy) {
      query.uploadedBy = uploadedBy;
    }

    if (req.user && req.user.role !== 'admin') {
      const userRole = req.user.userType === 'client' ? 'client' : req.user.role;
      const currentUserId = req.user._id ? req.user._id.toString() : null;
      
      const visibilityConditions = [
        { visibleTo: { $exists: false } },
        { visibleTo: { $size: 0 } },
        { visibleTo: { $in: ['all', userRole] } }
      ];

      // If user is a client, they should only see files for their projects OR files they uploaded
      if (req.user.userType === 'client' && currentUserId) {
        // Resolve Client ID from User email
        const { User } = await import('../models/User.js');
        const { Client } = await import('../models/Client.js');
        
        const userDoc = await User.findById(currentUserId);
        let actualClientId = currentUserId;
        if (userDoc) {
          const clientDoc = await Client.findOne({ email: userDoc.email });
          if (clientDoc) actualClientId = clientDoc._id.toString();
        }

        const clientProjects = await Project.find({ clientId: actualClientId }, '_id');
        const projectIds = clientProjects.map(p => p._id.toString());
        
        query.$and = [
          {
            $or: [
              { uploadedBy: currentUserId },
              { projectId: { $in: projectIds } }
            ]
          },
          { $or: visibilityConditions }
        ];
      } else {
        // Developer / Manager logic: they can see files based on visibleTo + legacy + their own uploads
        const accessConditions = [...visibilityConditions];
        if (currentUserId) {
           accessConditions.push({ uploadedBy: currentUserId });
        }
        query.$or = accessConditions;
      }
    }

    const files = await File.find(query)
      .sort({ uploadedDate: -1 });

    res.status(200).json(files);

  } catch (error) {
    console.error('Get files error:', error);

    res.status(500).json({
      error: error.message
    });
  }
};


// ==========================================
// GET FILES FOR DEVELOPER PORTAL
// ==========================================

export const getDeveloperFiles = async (req, res) => {
  try {

    const { projectId } = req.query;

    const query = {};

    // If developer is viewing files for a specific project
    if (projectId) {
      query.projectId = projectId;
    }

    if (req.user && req.user.role !== 'admin') {
      const userRole = req.user.userType === 'client' ? 'client' : req.user.role;
      const currentUserId = req.user._id ? req.user._id.toString() : null;
      
      const visibilityConditions = [
        { visibleTo: { $exists: false } },
        { visibleTo: { $size: 0 } },
        { visibleTo: { $in: ['all', userRole] } }
      ];

      if (currentUserId) {
        visibilityConditions.push({ uploadedBy: currentUserId });
      }

      query.$or = visibilityConditions;
    }

    const files = await File.find(query)
      .sort({ uploadedDate: -1 });

    res.status(200).json(files);

  } catch (error) {

    console.error('Get developer files error:', error);

    res.status(500).json({
      error: error.message
    });
  }
};


import { Notification } from '../models/Notification.js';

// ==========================================
// CREATE FILE
// ==========================================

export const createFile = async (req, res) => {
  try {

    const newFile = new File(req.body);

    const savedFile = await newFile.save();

    // Create Notification if associated with a Project
    if (savedFile.projectId && mongoose.Types.ObjectId.isValid(savedFile.projectId)) {
      const project = await Project.findById(savedFile.projectId);
      if (project && project.clientId) {
        // If the uploader is NOT the client themselves, notify the client
        if (savedFile.uploadedBy !== project.clientId.toString()) {
          await Notification.create({
            clientId: project.clientId.toString(),
            type: 'file',
            message: `${savedFile.uploadedByName || 'Someone'} uploaded a new file: ${savedFile.name} for project ${project.projectName || 'your project'}.`,
            relatedId: savedFile._id.toString()
          });
        }
      }
    }

    res.status(201).json(savedFile);

  } catch (error) {

    console.error('Create file error:', error);

    res.status(400).json({
      error: error.message
    });
  }
};


// ==========================================
// DELETE FILE
// ==========================================

export const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    if (file.url) {
      const url = file.url;
      // Extract resource_type
      let resourceType = 'image';
      if (url.includes('/raw/upload/')) resourceType = 'raw';
      else if (url.includes('/video/upload/')) resourceType = 'video';

      // Extract public_id
      const uploadIndex = url.indexOf('/upload/');
      if (uploadIndex !== -1) {
        let afterUpload = url.substring(uploadIndex + 8);
        
        // Remove version string (e.g. 'v1234567890/')
        if (afterUpload.match(/^v\d+\//)) {
          afterUpload = afterUpload.replace(/^v\d+\//, '');
        }
        
        let publicId = afterUpload;
        // Cloudinary requires the extension for 'raw' files, but forbids it for 'image'/'video'
        if (resourceType !== 'raw') {
          const lastDot = publicId.lastIndexOf('.');
          if (lastDot !== -1) {
            publicId = publicId.substring(0, lastDot);
          }
        }

        try {
          // Import cloudinary dynamically or make sure it's imported at the top
          const { cloudinary } = await import('../utils/cloudinary.js');
          await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
          console.log(`🗑️ Deleted from Cloudinary: ${publicId} (${resourceType})`);
        } catch (cloudinaryErr) {
          console.error('Failed to delete from Cloudinary:', cloudinaryErr);
          // We continue to delete the DB record even if Cloudinary fails
        }
      }
    }

    await File.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'File deleted successfully from database and Cloudinary'
    });

  } catch (error) {

    console.error('Delete file error:', error);

    res.status(500).json({
      error: error.message
    });
  }
};