const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    serviceType: {
      type: String,
      enum: ["Web", "Mobile", "UI/UX", "Other"],
      required: true
    },
    requirements: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Resolved"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceInquiry", serviceSchema);
