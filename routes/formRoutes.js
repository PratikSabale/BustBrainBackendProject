const express = require("express");
const router = express.Router();
const Form = require("../models/Form");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("headerImage"), async (req, res) => {
  try {
    const formData = { ...req.body };

    // Parse questions if they come as a string
    if (typeof formData.questions === "string") {
      formData.questions = JSON.parse(formData.questions);
    }

    if (req.file) {
      formData.headerImage = `data:${
        req.file.mimetype
      };base64,${req.file.buffer.toString("base64")}`;
    }

    const form = new Form(formData);
    const savedForm = await form.save();
    res.status(201).json(savedForm);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while creating form" });
  }
});

router.get("/", async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching forms" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: "Form not found" });
    }
    res.json(form);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching form" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedForm = await Form.findByIdAndDelete(req.params.id);
    if (!deletedForm) {
      return res.status(404).json({ message: "Form not found" });
    }
    res.json({ message: "Form deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while deleting form" });
  }
});

module.exports = router;
