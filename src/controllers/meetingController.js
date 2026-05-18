const Meeting = require("../models/Meeting");

const { v4: uuidv4 } = require("uuid");

exports.createMeeting = async (req, res) => {

  const meeting = await Meeting.create({

    title: req.body.title,

    roomId: uuidv4(),

    host: req.user._id

  });

  res.status(201).json(meeting);

};

exports.getMeeting = async (req, res) => {

  const meeting = await Meeting.findById(req.params.id);

  if (!meeting) {

    return res.status(404).json({
      message: "Meeting not found"
    });

  }

  res.json(meeting);

};