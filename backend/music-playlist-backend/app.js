const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// const authRoutes = require("./route/music.Manger");

const app = express();

app.use(cors());
app.use(express.json());
 
mongoose.connect(
  "mongodb://localhost:27017/music_playlist"
);

app.use('/api', require('./route'));

app.listen(5000, () => {
  console.log("Server Running");
});