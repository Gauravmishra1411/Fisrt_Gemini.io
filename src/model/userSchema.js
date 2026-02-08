const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  userName: {
    type: String,
  },
  email: {
    type: String,
    unique:true
  },
  password: {
    type: String,

  },
  image: {
    type: String,
  },
},{timeseries:true});
module.exports=mongoose.model("user",userSchema)