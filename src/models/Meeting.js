const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  roomId: {
    type: String,
    required: true
  },

  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],

  status: {
    type: String,
    enum: ["scheduled", "live", "ended"],
    default: "scheduled"
  }

}, { timestamps: true });

module.exports = mongoose.model("Meeting", meetingSchema);