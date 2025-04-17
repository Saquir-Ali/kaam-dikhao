const Template = require('../models/Template');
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
        const template = await Template.findById(req.params.id);
        if (!template) return res.status(404).json({ error: 'Not found' });
        res.status(200).json(template);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching template' });
    }
};

exports.submitTemplate = async (req, res) => {
    try {
        const fieldValues = req.body;
        const userId = req.user._id;
        console.log("userId : ", userId)
        const { id: templateId } = req.params;

        const existing = await TemplateSubmission.findOne({
            userId,
            templateId
        });
        if (existing) {
            return res.status(400).json({ message: 'You already submitted this template.' });
        }

        const template = await Template.findById(templateId);
        if (!template) return res.status(404).json({ error: "Template not found" });

        //Payment logic
        //   const access = await UserTemplateAccess.findOne({
        //     userId: req.user._id,
        //     templateId
        //   });

        //   if (!access) {
        //     return res.status(403).json({ error: "You need to purchase this template first" });
        //   }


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

        const submission = new TemplateSubmission({
            userId,
            templateId,
            fieldValues,
        });

        const saved = await submission.save();
        res.status(201).json(saved);
    } catch (err) {
        console.error("Submit Error", err);
        res.status(500).json({ error: "Error submitting template" });
    }
};


exports.getUserSubmissions = async (req, res) => {
    try {
        const submissions = await TemplateSubmission.find({ userId: req.params.userId })
            .populate('templateId', 'name previewUrl');

        res.status(200).json(submissions);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching submissions' });
    }
};
