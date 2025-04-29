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

        const template = await Template.findOne({templateId:templateId});
        if (!template) return res.status(404).json({ error: "Template not found" });

        const user = await User.findById(userId);
        if (!user.purchasedTemplates.includes(templateId)) {
          return res.status(403).json({ message: 'Template not purchased' });
        }

        const existing = await TemplateSubmission.findOne({
            userId,
            templateId
        });

        if (existing) {
            return res.status(400).json({ message: 'You already submitted this template.' });
        }

        const now = new Date();
        const subscriptionEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        const errors = [];

        template.fields.forEach((field) => {
            const value = fieldValues[field.name];

            if (field.required && (value === undefined || value === "")) {
                errors.push(`${field.label} is required`);
            }

            if (field.type === "imageList" || field.type === "list") {
                if (!Array.isArray(value)) {
                    errors.push(`${field.label} must be an array`);
                } else if (field.max && value.length > field.max) {
                    errors.push(`${field.label} allows max ${field.max} items`);
                }
            }

            if (field.type === "image" && typeof value !== "string") {
                errors.push(`${field.label} must be an image URL`);
            }

            // Add more validation logic here as needed
        });

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        // Smart URI generation
        let customURI = req.body.customURI;
        if (!customURI) {
            const user = req.user;
            const username = user.username || user.email.split('@')[0];
            const randomSuffix = Math.random().toString(36).substring(2, 6);
            customURI = `${username}-${templateId.slice(-4)}-${randomSuffix}`;
        }

        // Ensure uniqueness
        let existingURI = await TemplateSubmission.findOne({ customURI });
        while (existingURI) {
            customURI += '-' + Math.random().toString(36).substring(2, 4);
            existingURI = await TemplateSubmission.findOne({ customURI });
        }
        const submission = new TemplateSubmission({
            userId,
            templateId,
            fieldValues,
            customURI,
            subscriptionEnd
        });

        const saved = await submission.save();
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
  