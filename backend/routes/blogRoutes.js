const express = require("express");
const { blogController } = require("../Controller/blogController");

const router = express.Router();

router.get("/", blogController.getBlogs);
router.get("/:id", blogController.getBlog);
router.post("/", blogController.addBlog);
router.delete("/:id", blogController.deleteBlog);
router.put("/:id", blogController.updatedBlog);

module.exports = router;
