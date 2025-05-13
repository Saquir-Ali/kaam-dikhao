const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// Helper function to build the public ID for the file in Cloudinary
const buildPublicId = ({ type, userId, templateName, projectId, imageName }) => {
  if (!imageName) {
    throw new Error('File name is required');
  }

  // Sanitize imageName to remove unsafe characters
  const sanitizedImageName = imageName.replace(/[^a-zA-Z0-9_-]/g, '_');  // This ensures the image name is safe

  switch (type) {
    case 'template-preview':
      if (!templateName) throw new Error('Template name is required for template preview');
      return `portfolio-gen/templates/${templateName}/${sanitizedImageName}`;

    case 'user-image':
      if (!userId) throw new Error('User ID is required for user image');
      return `portfolio-gen/users/${userId}/${sanitizedImageName}`;

    case 'project-image':
      if (!userId || !projectId) throw new Error('User ID and Project ID are required for project image');
      return `portfolio-gen/users/${userId}/projects/${projectId}/${sanitizedImageName}`;

    case 'avatar':
      if (!userId) throw new Error('User ID is required for avatar');
      return `portfolio-gen/users/${userId}/avatar/${sanitizedImageName}`;

    case 'file':
      if (!userId) throw new Error('User ID is required for file upload');
      return `portfolio-gen/users/${userId}/files/${sanitizedImageName}`;

    default:
      throw new Error('Invalid asset type');
  }
};

// Main upload function to Cloudinary
const uploadToCloudinary = async ({ filePath, type, userId, templateName, projectId, imageName }) => {
  try {
    const publicId = buildPublicId({ type, userId, templateName, projectId, imageName });

    // Upload to Cloudinary with resource_type based on file type
    const result = await cloudinary.uploader.upload(filePath, {
      public_id: publicId,
      resource_type: type === 'file' ? 'auto' : 'image', // Use 'auto' for non-image files (PDF, ZIP, EXE)
    });

    return {
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

module.exports = uploadToCloudinary;
