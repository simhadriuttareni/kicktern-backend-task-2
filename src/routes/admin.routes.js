const express = require("express");
const router = express.Router();
const protect = require("../middlewares/auth.middleware");

const {
  getAllContacts,
  getAllInquiries,
  updateInquiryStatus,
  deleteInquiry
} = require("../controllers/admin.controller");

router.get("/contacts", protect, getAllContacts);
router.get("/services", protect, getAllInquiries);
router.patch("/services/:id", protect, updateInquiryStatus);
router.delete("/services/:id", protect, deleteInquiry);

module.exports = router;
