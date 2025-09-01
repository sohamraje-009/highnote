const Note = require("../models/Note");

exports.createNote = async (req, res) => {
  const note = await Note.create({ userId: req.user, content: req.body.content });
  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ userId: req.user });
  res.json(notes);
};

exports.deleteNote = async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, userId: req.user });
  res.json({ message: "Note deleted" });
};