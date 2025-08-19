const bloging = require("../model/blogModel");
const getBlogs = async (req, res) => {
  const blogs = await bloging.find();
  if (!blogs) {
    res.status(404);
    throw new Error("Blog Not Found");
  }

  res.json(blogs);
};

const getBlog = async (req, res) => {
  const blogs = await bloging.findById(req.params.id);
  if (!blogs) {
    res.status(404);
    throw new Error("Blog Not Found");
  }

  res.json(blogs);
};

const addBlog = async (req, res) => {
  const { tittle, description, author, isPublished, thumbnail } = req.body;

  if (!tittle || !description || !author || !isPublished || !thumbnail) {
    res.status(401);
    throw new Error("Please Fill All Details");
  }

  const newblog = await bloging.create({
    tittle,
    description,
    author,
    isPublished,
    thumbnail,
  });

  if (!newblog) {
    res.status(401);
    throw new Error("Blog Not Created");
  }

  res.status(201).json(newblog);
};

const updatedBlog = async (req, res) => {
  const updateBlog = await bloging.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!updateBlog) {
    res.status(401);
    throw new Error("Blog Not Updated");
  }

  res.status(200).json(updateBlog);
};

const deleteBlog = async (req, res) => {
  await bloging.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
  });
};

const blogController = { getBlogs, getBlog, addBlog, updatedBlog, deleteBlog };
module.exports = { blogController };
