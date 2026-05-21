const mongoose = require("mongoose");

const expertsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true,
    enum: ["anxiety", "depression", "lifestyle", "mindfulness"]
  },

  expertise: {
    type: [String],
    default: []
  },

  languages: {
    type: [String],
    default: []
  },

  sessionType: {
    type: String,
    enum: ["individual", "couple"],
    default: "individual"
  },

  experience: {
    type: Number,
    default: 0
  },

  isAvailable: {
    type: Boolean,
    default: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

expertsSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Expert", expertsSchema);