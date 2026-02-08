const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
  image: {
    type: String,
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  caption: {
    type: String,
  },
  user: {
    type: String,
  },
});
module.exports = mongoose.model("post", postSchema);
