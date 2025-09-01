const express = require("express");
const router = express.Router();
const { createNote, getNotes, deleteNote } = require("../controllers/noteController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, getNotes);
router.post("/", auth, createNote);
router.delete("/:id", auth, deleteNote);

module.exports = router;