const express = require("express");
const router = express.Router();
const { createServiceInquiry } = require("../controllers/service.controller");

router.post("/", createServiceInquiry);

module.exports = router;
