const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    tittle: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    isPublished: {
      type: Boolean,
      required: true,
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("blog", blogSchema);
