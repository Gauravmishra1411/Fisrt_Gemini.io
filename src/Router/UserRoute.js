const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userSchema = require("../model/userSchema");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const fileUpload = require("../config/image.config");
const auth = require("../middelwere/auth");
const generateContent = require("../services/gemini");
const postSchema = require("../model/post");
router.post("/sigin", upload.single("image"), async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    console.log(userName, email, password);
    if (!userName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const isUser = await userSchema.findOne({ email });
    if (isUser) {
      return res.status(409).json({
        message: "User already registered",
      });
    }

    const imageUpload = await fileUpload(req.file);
    imageUrl = imageUpload.url;
    const user = await userSchema.create({
      userName,
      email,
      password: await bcrypt.hash(password, 10),
      image: imageUrl,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User is not registered",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "User logged in successfully",
      data: user._id,
    });
  } catch (error) {
    console.error("Error in login:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
router.get("/getuser", auth, upload.single("image"), async (req, res) => {
  const file = req.file;
  const base64Image = Buffer.from(file.buffer).toString("base64");
  const caption = await generateContent(base64Image);
  const imageUpload = await fileUpload(req.file);
  imageUrl = imageUpload.url;
  console.log("=====>", caption.slice(0, 40));
  const response = await postSchema.create({
    image: imageUrl,
    caption: caption,
    user: req.user.userName,
  });
  res.status(200).json({
    caption,
    data: response,
  });
});

router.get("/logout", auth, async (req, res) => {
  res.clearCookie("token"); // cookie name same hona chahiye

  res.status(200).json({
    message: "Logout successful",
  });
});

module.exports = router;
