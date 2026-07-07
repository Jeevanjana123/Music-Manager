const express = require('express');
const router = express.Router();  
const { register,login } = require("../controller/musicController");
const {createPlaylist,getPlaylists } = require("../controller/playlistController");
const auth = require("../Middleware/auth");



router.post("/register", register);

router.post("/login", login);

router.post("/create", auth, createPlaylist);

router.get("/list", auth, getPlaylists);

module.exports = router;
