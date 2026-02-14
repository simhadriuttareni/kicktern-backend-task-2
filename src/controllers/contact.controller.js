const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      message: "Name, Email and Message are required"
    });
  }

  const contact = await Contact.create({
    name,
    email,
    phone,
    message
  });

  res.status(201).json({
    success: true,
    data: contact
  });
};
