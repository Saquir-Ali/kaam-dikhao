const fs = require('fs');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

const handleImageUpload = async (req, res) => {
  const { type, templateName, imageName, projectId } = req.body;
  const userId = req.user?._id || 'guest';

  // Handle both single and multiple files
  const files = req.files?.length ? req.files : [req.file];

  if (!files || !files[0]) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  try {
    const uploadResults = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Use imageName from body, or fallback to filename per file in multiple upload
      const currentImageName =
        files.length > 1
          ? file.originalname.split('.')[0] // Strip file extension
          : imageName || file.originalname.split('.')[0];

      const result = await uploadToCloudinary({
        filePath: file.path,
        type,
        userId,
        projectId,
        templateName,
        imageName: currentImageName,
      });

      fs.unlinkSync(file.path); // Clean up temp file

      if (result.success) {
        uploadResults.push({
          success: true,
          url: result.url,
          public_id: result.public_id,
        });
      } else {
        uploadResults.push({
          success: false,
          error: result.error,
        });
      }
    }

    const allSuccessful = uploadResults.every((r) => r.success);

    return res.status(allSuccessful ? 200 : 500).json({
      success: allSuccessful,
      results: uploadResults,
      message: allSuccessful ? 'Upload successful' : 'Some uploads failed',
    });
  } catch (err) {
    console.error('Upload controller error:', err.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

const handleFileUpload = async (req, res) => {
  const { type, templateName, imageName, projectId } = req.body;
  const userId = req.user?._id || 'guest';

  // Handle both single and multiple files
  const files = req.files?.length ? req.files : [req.file];

  if (!files || !files[0]) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  try {
    const uploadResults = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Determine the current file name (fallback to provided imageName or original name)
      const currentFileName =
        files.length > 1
          ? file.originalname.split('.')[0] // Strip file extension
          : imageName || file.originalname.split('.')[0];

      // Prepare the file path and other parameters for upload
      const result = await uploadToCloudinary({
        filePath: file.path,
        type,
        userId,
        projectId,
        templateName,
        fileName: currentFileName, // Pass file name
      });

      // Cleanup the temporary file
      fs.unlinkSync(file.path);

      // Store the upload result (success or failure)
      if (result.success) {
        uploadResults.push({
          success: true,
          url: result.url,
          public_id: result.public_id,
        });
      } else {
        uploadResults.push({
          success: false,
          error: result.error,
        });
      }
    }

    // Check if all uploads were successful
    const allSuccessful = uploadResults.every((r) => r.success);

    return res.status(allSuccessful ? 200 : 500).json({
      success: allSuccessful,
      results: uploadResults,
      message: allSuccessful ? 'Upload successful' : 'Some uploads failed',
    });
  } catch (err) {
    console.error('Upload controller error:', err.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
module.exports = { handleFileUpload , handleImageUpload};
