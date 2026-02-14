const ServiceInquiry = require("../models/ServiceInquiry");

exports.createServiceInquiry = async (req, res) => {
  const { name, email, serviceType, requirements } = req.body;

  if (!name || !email || !serviceType || !requirements) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const inquiry = await ServiceInquiry.create({
    name,
    email,
    serviceType,
    requirements
  });

  res.status(201).json({
    success: true,
    data: inquiry
  });
};
