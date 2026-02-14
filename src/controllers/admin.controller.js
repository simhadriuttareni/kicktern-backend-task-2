const Contact = require("../models/Contact");
const ServiceInquiry = require("../models/ServiceInquiry");

exports.getAllContacts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const total = await Contact.countDocuments();
  const contacts = await Contact.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: contacts
  });
};

exports.getAllInquiries = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const total = await ServiceInquiry.countDocuments();
  const inquiries = await ServiceInquiry.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: inquiries
  });
};

exports.updateInquiryStatus = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({
      message: "Status is required"
    });
  }

  const inquiry = await ServiceInquiry.findById(req.params.id);

  if (!inquiry) {
    return res.status(404).json({
      message: "Inquiry not found"
    });
  }

  inquiry.status = status;
  const updated = await inquiry.save();

  res.json({
    success: true,
    data: updated
  });
};

exports.deleteInquiry = async (req, res) => {
  const inquiry = await ServiceInquiry.findById(req.params.id);

  if (!inquiry) {
    return res.status(404).json({
      message: "Inquiry not found"
    });
  }

  await inquiry.deleteOne();

  res.json({
    success: true,
    message: "Inquiry deleted successfully"
  });
};
