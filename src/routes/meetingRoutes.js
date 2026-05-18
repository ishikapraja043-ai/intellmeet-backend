const express = require("express");

const router = express.Router();

const {
  createMeeting,
  getMeeting
} = require("../controllers/meetingController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createMeeting);

router.get("/:id", protect, getMeeting);

module.exports = router;