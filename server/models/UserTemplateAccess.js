const mongoose = require("mongoose");

const UserTemplateAccessSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  templateId: { type: mongoose.Schema.Types.ObjectId, ref: "Template", required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserTemplateAccess", UserTemplateAccessSchema);
