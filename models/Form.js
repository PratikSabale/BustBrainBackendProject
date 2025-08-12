const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: ["categorize", "cloze", "comprehension"],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    required: { type: Boolean, default: false },
    options: {
      categories: { type: [String], default: undefined },
      items: { type: [String], default: undefined },

      text: { type: String, default: "" },
      blanks: [
        {
          position: { type: Number },
          correctAnswer: { type: String },
        },
      ],

      passage: { type: String, default: "" },
      questions: [
        {
          questionText: { type: String },
          answer: { type: String },
        },
      ],
    },
  },
  { _id: false }
);

const FormSchema = new mongoose.Schema(
  {
    title: { type: String, default: "Untitled Form" },
    description: { type: String, default: "" },
    headerImage: { type: String, default: "" },
    questions: { type: [QuestionSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Form", FormSchema);
