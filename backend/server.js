const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db_config");

connectDB();
const app = express();
const PORT = process.env.PORT || 4000;

// body-parser

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    msg: "WELCOMEW TO THE BLOG API",
  });
});

// blog routes

app.use("/api/blog", require("./routes/blogRoutes"));

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNIG AT PORT : ${PORT}`);
});
