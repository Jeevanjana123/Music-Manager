const Playlist = require("../module/playList");

const createPlaylist = async (req, res) => {
  try {
    const { name, description, category } = req.body;

    const playlist = await Playlist.create({
      name,
      description,
      category,
      userId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      message: "Playlist Created Successfully",
      playlist,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({
      userId: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json(playlists);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createPlaylist,
  getPlaylists,
};