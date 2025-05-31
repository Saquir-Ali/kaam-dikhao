const Template = require('../models/Template');
const User = require('../models/Users');
const TemplateSubmission = require('../models/TemplateSubmission');
const Purchase = require('../models/Purchase');
const ExpiredTemplateSubmission = require('../models/ExpiredTemplateSubmission');
const fs = require('fs');
const uploadToCloudinary = require('../utils/uploadToCloudinary');
const SiteStats = require('../models/SiteStats');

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
    const userId = req.user._id;
    const { id: templateId } = req.params;
    const rawFieldValues = req.body;
    const template = await Template.findOne({ templateId });
    if (!template) {
      return res.status(404).json({ error: "Template not found" });
    }

    const user = await User.findById(userId);
    if (!user.purchasedTemplates.includes(templateId)) {
      return res.status(403).json({ message: "Template not purchased" });
    }

    // Clone raw fields to modify safely
    const fieldValues = { ...rawFieldValues };
    const fileMap = {};

    // Upload files to Cloudinary and build fileMap
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const fieldName = file.fieldname;

        const result = await uploadToCloudinary({
          filePath: file.path,
          type: "file",
          userId,
          templateName: template.name,
          imageName: file.originalname,
        });

        fs.unlinkSync(file.path);

        if (!result.success) {
          return res
            .status(400)
            .json({ error: `Failed to upload ${file.originalname}: ${result.error}` });
        }

        fileMap[fieldName] = {
          secure_url: result.url,
          public_id: result.public_id,
          originalName: file.originalname,
          fileType: file.mimetype,
        };
      }
    }

    // Inject file upload metadata into nested fields
    for (const key in fileMap) {
      const match = key.match(/^(\w+)\[(\d+)]\[(\w+)]$/);
      if (match) {
        const [, arrayField, indexStr, subField] = match;
        const index = Number(indexStr);

        if (typeof fieldValues[arrayField] === "string") {
          try {
            fieldValues[arrayField] = JSON.parse(fieldValues[arrayField]);
          } catch {
            fieldValues[arrayField] = [];
          }
        }

        if (!Array.isArray(fieldValues[arrayField])) fieldValues[arrayField] = [];
        if (!fieldValues[arrayField][index]) fieldValues[arrayField][index] = {};

        fieldValues[arrayField][index][subField] = fileMap[key];
      } else {
        fieldValues[key] = fileMap[key].secure_url; 
      }
    }

    // Check for existing submission
    const existingSubmission = await TemplateSubmission.findOne({ userId, templateId });
    if (!existingSubmission) {
      return await handleNewSubmission(fieldValues, template, user);
    } else {
      return await handleUpdateSubmission(existingSubmission, fieldValues, template, user);
    }

    // --------------------------------------------
    // Create new submission
    async function handleNewSubmission(fieldValues, template, user) {
      const purchase = await Purchase.findOne({
        user: user._id,
        template: template.templateId,
        isValid: true,
      });

      if (!purchase) {
        return res.status(403).json({ message: "No valid purchase found" });
      }

      const now = new Date();
      const subscriptionEnd = purchase.subscriptionEnd;

      if (!subscriptionEnd || now > subscriptionEnd) {
        return res.status(403).json({ message: "Your subscription has expired" });
      }

      const errors = [];
      template.fields.forEach((field) => {
        let value = fieldValues[field.name];
        validateAndParseField(field, value, fieldValues, errors);
      });

      if (errors.length > 0) {
        return res.status(400).json({ errors });
      }

      let customURI = req.body.customURI;
      if (!customURI) {
        const username = user.username || user.email.split("@")[0];
        const randomSuffix = Math.random().toString(36).substring(2, 6);
        customURI = `${username}-${templateId.slice(-4)}-${randomSuffix}`;
      }

      let existingURI = await TemplateSubmission.findOne({ customURI });
      while (existingURI) {
        customURI += "-" + Math.random().toString(36).substring(2, 4);
        existingURI = await TemplateSubmission.findOne({ customURI });
      }

      const newSubmission = new TemplateSubmission({
        userId,
        templateId,
        fieldValues,
        customURI,
        subscriptionEnd,
      });

      await newSubmission.save();
      user.templateSubmissions.push(newSubmission._id);
      await user.save();
      // Update SiteStats totalUsers count
      let stats = await SiteStats.findOne();
      if (!stats) {
        stats = new SiteStats();
      }
      stats.portfolioCreated = (stats.portfolioCreated || 0) + 1;
      await stats.save();

      return res.status(201).json({
        message: "Your portfolio is created!",
        data: newSubmission,
      });
    }

    // --------------------------------------------
    // Update existing submission
    async function handleUpdateSubmission(submission, fieldValues, template, user) {
      const purchase = await Purchase.findOne({
        user: user._id,
        template: template.templateId,
        isValid: true,
      });

      if (!purchase) {
        return res.status(403).json({ message: "No valid purchase found" });
      }

      const now = new Date();
      const subscriptionEnd = purchase.subscriptionEnd;

      if (!subscriptionEnd || now > subscriptionEnd) {
        return res.status(403).json({ message: "Your subscription has expired" });
      }

      const errors = [];
      const updatedFieldValues = { ...submission.fieldValues };

      template.fields.forEach((field) => {
        let value = fieldValues[field.name];

        if (value === undefined || value === null) {
          value = submission.fieldValues[field.name];
        }

        if (
          typeof value === "string" &&
          ["list", "imageList", "object", "projects"].includes(field.type)
        ) {
          try {
            value = JSON.parse(value);
          } catch {
            errors.push(`${field.label} must be valid JSON`);
          }
        }

        updatedFieldValues[field.name] = value;

        if (field.required && (value === undefined || value === "")) {
          errors.push(`${field.label} is required`);
        }

        if ((field.type === "imageList" || field.type === "list") && !Array.isArray(value)) {
          errors.push(`${field.label} must be an array`);
        }

        if (field.max && Array.isArray(value) && value.length > field.max) {
          errors.push(`${field.label} allows max ${field.max} items`);
        }

        if (field.type === "image" && typeof value !== "string") {
          errors.push(`${field.label} must be an image URL`);
        }
      });

      if (errors.length > 0) {
        return res.status(400).json({ errors });
      }

      submission.fieldValues = updatedFieldValues;
      const updatedSubmission = await submission.save();

      return res.status(200).json({
        message: "Your portfolio has been updated!",
        data: updatedSubmission,
      });
    }

    // --------------------------------------------
    // Validation helper
    function validateAndParseField(field, value, fieldValues, errors) {
      if (
        typeof value === "string" &&
        ["list", "imageList", "object", "projects"].includes(field.type)
      ) {
        try {
          const parsed = JSON.parse(value);
          fieldValues[field.name] = parsed;
          value = parsed;
        } catch {
          errors.push(`${field.label} must be valid JSON`);
        }
      }

      if (field.required && (value === undefined || value === "")) {
        errors.push(`${field.label} is required`);
      }

      if ((field.type === "imageList" || field.type === "list") && !Array.isArray(value)) {
        errors.push(`${field.label} must be an array`);
      }

      if (field.max && Array.isArray(value) && value.length > field.max) {
        errors.push(`${field.label} allows max ${field.max} items`);
      }

      if (field.type === "image" && typeof value !== "string") {
        errors.push(`${field.label} must be an image URL`);
      }
    }
  } catch (err) {
    console.error("Submit Error", err);
    res.status(500).json({ error: "Error submitting template" });
  }
};
exports.getUserSubmissions = async (req, res) => {
  try {
    // Fetch user's submissions
    const submissions = await TemplateSubmission.find({ userId: req.user._id });

    // Extract all unique templateIds
    const templateIds = [...new Set(submissions.map(sub => sub.templateId))];

    // Fetch corresponding templates
    const templates = await Template.find({ templateId: { $in: templateIds } });

    // Create a map for quick lookup
    const templateMap = {};
    templates.forEach(template => {
      templateMap[template.templateId] = {
        name: template.name,
        previewUrl: template.previewUrl,
        price: template.price
      };
    });

    // Attach template data to each submission
    const enrichedSubmissions = submissions.map(sub => ({
      ...sub.toObject(),
      template: templateMap[sub.templateId] || null
    }));

    res.status(200).json(enrichedSubmissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching submissions' });
  }
};

// This is used for dynamic template rendaring initailly user will fetch template and its corresponding fields with 
// CustomURI then map it with template design and pass data as param in template so user will able see there portfolio
exports.getByCustomURI = async (req, res) => {
  const submission = await TemplateSubmission.findOne({ customURI: req.params.uri }).populate('templateId');
  const now = new Date();
  if (!submission || now > submission.subscriptionEnd) {
    if (submission) {

      // Step 1: Archive the expired submission
      await ExpiredTemplateSubmission.create({
        originalSubmissionId: submission._id,
        userId: submission.userId,
        templateId: submission.templateId,
        fieldValues: submission.fieldValues,
        customURI: submission.customURI,
        submissionDate: submission.submissionDate,
        subscriptionEnd: submission.subscriptionEnd,
        expiredAt: now // triggers TTL countdown if set
      });

      const user = await User.findById(submission.userId);

      if (user) {
        // 1. Remove expired template from user's purchasedTemplates
        user.purchasedTemplates = user.purchasedTemplates.filter(
          (tid) => tid !== submission.templateId
        );

        // 2. Remove expired submission from templateSubmissions
        user.templateSubmissions = user.templateSubmissions.filter(
          (subId) => subId.toString() !== submission._id.toString()
        );

        await user.save();

        // 3. Invalidate related purchases
        await Purchase.updateMany(
          { user: submission.userId, template: submission.templateId },
          { isValid: false }
        );
      }

      // 4. Delete the expired submission
      await TemplateSubmission.findByIdAndDelete(submission._id);
    }

    return res.status(403).json({
      error: "Portfolio expired or not found"
    });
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
    template: submission?.templateId,
    data: fieldValues
  });
};

exports.getExpiredSubmissions = async (req, res) => {
  try {
    // Get expired submissions by user
    const expiredSubmissions = await ExpiredTemplateSubmission.find({ userId: req.user._id });

    // Get unique templateIds from submissions
    const templateIds = expiredSubmissions.map(sub => sub.templateId);

    // Fetch templates for those IDs
    const templates = await Template.find({ templateId: { $in: templateIds } });
    const templateMap = {};
    templates.forEach(template => {
      templateMap[template.templateId] = {
        name: template.name,
        previewUrl: template.previewUrl,
        price: template.price,
        templateId: template.templateId
      };
    });

    // Attach template data to each submission
    const enrichedSubmissions = expiredSubmissions.map(sub => ({
      ...sub.toObject(),
      template: templateMap[sub.templateId] || null
    }));

    res.status(200).json(enrichedSubmissions);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching expired submissions' });
  }
};
// controllers/templateController.js
exports.renewSubmission = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Fetch expired submission
    const expiredSub = await ExpiredTemplateSubmission.findById(id);
    if (!expiredSub) {
      return res.status(404).json({ message: 'Expired submission not found or already removed.' });
    }

    // 2. Validate template and user
    const template = await Template.findOne({ templateId: expiredSub.templateId });
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }

    const user = await User.findById(expiredSub.userId);
    if (!user || !user.purchasedTemplates.includes(expiredSub.templateId)) {
      return res.status(403).json({ message: 'Template not purchased' });
    }

    // 3. Find the latest valid purchase for this user & template
    const purchase = await Purchase.findOne({
      user: expiredSub.userId,
      template: expiredSub.templateId,
      isValid: true
    }).sort({ purchasedAt: -1 }); // latest purchase

    if (!purchase) {
      return res.status(400).json({ message: 'Payment required to renew the subscription' });
    }

    // 4. Use the planDuration from purchase for renewal
    const months = purchase.planDuration || 1;

    // 5. Set new subscription start & end dates
    const submissionDate = new Date();
    const subscriptionEnd = new Date(submissionDate);
    subscriptionEnd.setMonth(subscriptionEnd.getMonth() + months);

    // 6. Create a new active TemplateSubmission
    const newSubmission = await TemplateSubmission.create({
      userId: expiredSub.userId,
      templateId: expiredSub.templateId,
      fieldValues: expiredSub.fieldValues,
      customURI: expiredSub.customURI,
      submissionDate,
      subscriptionEnd
    });

    // 7. Add to user's submissions
    user.templateSubmissions.push(newSubmission._id);
    await user.save();

    // 8. Remove the expired record
    await expiredSub.deleteOne();

    return res.status(200).json({
      message: `Your portfolio has been renewed for ${months} month(s)!`,
      data: newSubmission
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error during submission renewal',
      error: error.message
    });
  }
};
