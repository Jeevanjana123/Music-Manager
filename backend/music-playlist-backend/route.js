const express = require('express');
const router = express.Router();  


router.use('/user', require('./router/music.Manger'));


module.exports = router;
