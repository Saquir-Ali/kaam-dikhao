const Template = require('../models/Template');
const User = require('../models/Users');
const TemplateSubmission = require('../models/TemplateSubmission');

exports.getAllTemplates = async (req, res) => {
    try {
        const templates = await Template.find();
        res.status(200).json(templates);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching templates' });
    }
};

exports.getTemplateById = async (req, res) => {
    try {
        const template = await Template.findOne({ templateId: req.params.id });
        if (!template) return res.status(404).json({ error: 'Not found' });
        res.status(200).json(template);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching template' });
    }
};


// User will able to submit there information for particular template if user purchessed template 
//==> purches logic is left
exports.submitTemplate = async (req, res) => {
    try {

        
        const fieldValues = req.body;
        const userId = req.user._id;
        const { id: templateId } = req.params;
        // Step 1: Find the template by its ID
        const template = await Template.findOne({ templateId: templateId });
        if (!template) return res.status(404).json({ error: "Template not found" });

        // Step 2: Check if the user purchased the template
        const user = await User.findById(userId);
        if (!user.purchasedTemplates.includes(templateId)) {
          return res.status(403).json({ message: 'Template not purchased' });
        }

        // Step 3: Prevent duplicate submissions for the same template
        const existing = await TemplateSubmission.findOne({
            userId,
            templateId
        });
        if (existing) {
          return res.status(400).json({ message: 'You already submitted this template.' });
        }

    // Step 4: Validate and normalize field values
    const now = new Date();
    const subscriptionEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days
    const errors = [];
    const typesToParse = ["list", "imageList", "object"];
    template.fields.forEach((field) => {
      let value = fieldValues[field.name];
    
      // Log the original type and value for debugging
      console.log(`Before parsing: ${field.name} =`, value, typeof value);
    
      // Try parsing only if string and expected to be object/array
      const shouldParse = ["list", "imageList", "object"].includes(field.type);
      if (typeof value === 'string' && shouldParse) {
        try {
          const parsed = JSON.parse(value);
          fieldValues[field.name] = parsed; // ✅ Assign parsed value back
          value = parsed;
        } catch (err) {
          console.warn(`Failed to parse field "${field.name}" as JSON:`, err.message);
          errors.push(`${field.label} must be valid JSON`);
        }
      }
    
      // Validation logic
      if (field.required && (value === undefined || value === "")) {
        errors.push(`${field.label} is required`);
      }
    
      if ((field.type === "imageList" || field.type === "list") && !Array.isArray(value)) {
        errors.push(`${field.label} must be an array`);
      }
    
      if ((field.type === "imageList" || field.type === "list") && field.max && Array.isArray(value) && value.length > field.max) {
        errors.push(`${field.label} allows max ${field.max} items`);
      }
    
      if (field.type === "image" && typeof value !== "string") {
        errors.push(`${field.label} must be an image URL`);
      }
    
      console.log(`After parsing: ${field.name} =`, fieldValues[field.name], typeof fieldValues[field.name]);
    });
    

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    // Step 5: Generate a unique custom URI
    let customURI = req.body.customURI;
    if (!customURI) {
      const username = user.username || user.email.split('@')[0];
      const randomSuffix = Math.random().toString(36).substring(2, 6);
      customURI = `${username}-${templateId.slice(-4)}-${randomSuffix}`;
    }

    // Ensure customURI is unique
    let existingURI = await TemplateSubmission.findOne({ customURI });
    while (existingURI) {
      customURI += '-' + Math.random().toString(36).substring(2, 4);
      existingURI = await TemplateSubmission.findOne({ customURI });
    }

    // Step 6: Create and save the new submission
    const submission = new TemplateSubmission({
      userId,
      templateId,
      fieldValues,
      customURI,
      subscriptionEnd
    });

    const saved = await submission.save();

    // Step 7: Add submission ID to user's templateSubmissions array
    user.templateSubmissions.push(saved._id);
    await user.save();

    // Step 8: Respond to client
    res.status(201).json({
      message: "Your portfolio is created!",
      data: saved
    });

  } catch (err) {
    console.error("Submit Error", err);
    res.status(500).json({ error: "Error submitting template" });
  }
};


exports.getUserSubmissions = async (req, res) => {
    try {
        const submissions = await TemplateSubmission.find({ userId: req.user._id })
        .populate('templateId', 'name previewUrl');
        res.status(200).json(submissions);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching submissions' });
    }
};

// This is used for dynamic template rendaring initailly user will fetch template and its corresponding fields with 
// CustomURI then map it with template design and pass data as param in template so user will able see there portfolio
exports.getByCustomURI = async (req, res) => {
    const submission = await TemplateSubmission.findOne({ customURI: req.params.uri }).populate('templateId');
  
    if (!submission || new Date() > submission.subscriptionEnd) {
      return res.status(403).send("Portfolio expired or not found");
    }

    const fieldValues = { ...submission.fieldValues };
    // Auto-parse any stringified JSON fields
    for (const key in fieldValues) {
      const value = fieldValues[key];
      if (typeof value === "string" && (value.startsWith("{") || value.startsWith("["))) {
        try {
          fieldValues[key] = JSON.parse(value);
        } catch (err) {
          console.warn(`Failed to parse field "${key}":`, err);
          // Optional: handle error, fallback, or log it
        }
      }
    }
    res.status(200).json({ 
      template: submission.templateId, 
      data: fieldValues 
    });
  };
  