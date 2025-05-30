const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// Helper function to sanitize input for public_id
const sanitizeForPublicId = (value) => {
  return String(value || '')
    .trim()
    .replace(/\s+/g, '-')         // Replace spaces with hyphens
    .replace(/[^a-zA-Z0-9-_]/g, '_'); // Replace unsafe characters
};

// Helper function to build the public ID for the file in Cloudinary
const buildPublicId = ({ type, userId, templateName, projectId, imageName }) => {
  if (!imageName) {
    throw new Error('File name is required');
  }

  const sanitizedImageName = sanitizeForPublicId(imageName);
  const sanitizedTemplateName = sanitizeForPublicId(templateName);
  const sanitizedUserId = sanitizeForPublicId(userId);
  const sanitizedProjectId = sanitizeForPublicId(projectId);

  switch (type) {
    case 'template-preview':
      if (!templateName) throw new Error('Template name is required for template preview');
      return `portfolio-gen/templates/${sanitizedTemplateName}/${sanitizedImageName}`;

    case 'user-image':
      if (!userId) throw new Error('User ID is required for user image');
      return `portfolio-gen/users/${sanitizedUserId}/${sanitizedImageName}`;

    case 'project-image':
      if (!userId || !projectId) throw new Error('User ID and Project ID are required for project image');
      return `portfolio-gen/users/${sanitizedUserId}/projects/${sanitizedProjectId}/${sanitizedImageName}`;

    case 'avatar':
      if (!userId) throw new Error('User ID is required for avatar');
      return `portfolio-gen/users/${sanitizedUserId}/avatar/${sanitizedImageName}`;

    case 'file':
      if (!userId) throw new Error('User ID is required for file upload');
      return `portfolio-gen/users/${sanitizedUserId}/files/${sanitizedImageName}`;
    case 'image':
      return `portfolio-gen/images/${sanitizedImageName}`;
    default:
      throw new Error('Invalid asset type');
  }
};

// Main upload function to Cloudinary
const uploadToCloudinary = async ({ filePath, type, userId, templateName, projectId, imageName }) => {
  try {
    const publicId = buildPublicId({ type, userId, templateName, projectId, imageName });

    const result = await cloudinary.uploader.upload(filePath, {
      public_id: publicId,
      resource_type: type === 'file' ? 'auto' : 'image',
    });

    return {
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || JSON.stringify(error),
    };
  }
};

module.exports = uploadToCloudinary;
