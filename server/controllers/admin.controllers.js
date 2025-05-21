const Template= require('../models/Template');
const fs = require('fs');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

// exports.createTemplate = async (req, res) => {
//     try {
//       let previewData = null;
  
//       // If a preview image was uploaded
//       if (req.file) {
//         const result = await uploadToCloudinary({
//           filePath: req.file.path,
//           type: 'template-preview',
//           templateName: req.body.name, // Assuming 'name' is used as templateName
//           imageName: 'preview',
//         });
  
//         // Delete temp file
//         fs.unlinkSync(req.file.path);
  
//         if (result.success) {
//           previewData = {
//             secure_url: result.url,
//             public_id: result.public_id,
//             width: result.width || null,
//             height: result.height || null,
//           };
//         } else {
//           return res.status(400).json({ error: result.error });
//         }
//       }
  
//       if (typeof req.body.fields === 'string') {
//         req.body.fields = JSON.parse(req.body.fields);
//       }
//       // Create template with previewUrl
//       const newTemplate = new Template({
//         ...req.body,
//         previewUrl: previewData,
//       });
//       const saved = await newTemplate.save();
//       res.status(201).json(saved);
//     } catch (err) {
//      res.status(500).json({ error: 'Error creating template' });
//     }
//   };

exports.createTemplate = async (req, res) => {
  try {
    let previewData = null;
    // 📁 Handle file upload (image or any file like PDF, ZIP, etc.)
    if (req.file) {
      const isImage = req.file.mimetype.startsWith('image/');
      const type = isImage ? 'template-preview' : 'file';
      const result = await uploadToCloudinary({
        filePath: req.file.path,
        type,
        templateName: req.body.name, // Use 'name' as folder under templates
        imageName: 'preview',
      });

      // 🧹 Delete the temp file
      fs.unlinkSync(req.file.path);

      if (result.success) {
        previewData = {
          secure_url: result.url,
          public_id: result.public_id,
          width: result.width || null,
          height: result.height || null,
          fileType: req.file.mimetype,
          originalName: req.file.originalname,
        };
      } else {
        return res.status(400).json({ error: result.error });
      }
    }

    // 🧾 Parse fields if sent as a string
    if (typeof req.body.fields === 'string') {
      req.body.fields = JSON.parse(req.body.fields);
    }

    // 🆕 Create and save template
    const newTemplate = new Template({
      ...req.body,
      previewUrl: previewData,
    });

    const saved = await newTemplate.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Template creation error:', err.message);
    res.status(500).json({ error: 'Error creating template' });
  }
};