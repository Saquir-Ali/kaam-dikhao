const Template= require('../models/Template')

exports.createTemplate = async (req, res) => {
    try {
        const newTemplate = new Template(req.body);
        const saved = await newTemplate.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: 'Error creating template' });
    }
};