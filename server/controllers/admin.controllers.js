const Template= require('../models/Template');
const fs = require('fs');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

exports.createTemplate = async (req, res) => {
    try {
      let previewData = null;
  
      // If a preview image was uploaded
      if (req.file) {
        const result = await uploadToCloudinary({
          filePath: req.file.path,
          type: 'template-preview',
          templateName: req.body.name, // Assuming 'name' is used as templateName
          imageName: 'preview',
        });
  
        // Delete temp file
        fs.unlinkSync(req.file.path);
  
        if (result.success) {
          previewData = {
            secure_url: result.url,
            public_id: result.public_id,
            width: result.width || null,
            height: result.height || null,
          };
        } else {
          return res.status(400).json({ error: result.error });
        }
      }
  
      if (typeof req.body.fields === 'string') {
        req.body.fields = JSON.parse(req.body.fields);
      }
      // Create template with previewUrl
      const newTemplate = new Template({
        ...req.body,
        previewUrl: previewData,
      });
      const saved = await newTemplate.save();
      res.status(201).json(saved);
    } catch (err) {
     res.status(500).json({ error: 'Error creating template' });
    }
  };