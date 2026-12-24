const express = require('express');
const musicController = require('../controllers/music.controller');
const { authArtist, authUser } = require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
});

const router = express.Router();

router.post("/upload", authArtist,
    upload.fields([
        { name: "musicFile", maxCount: 1 },
        { name: "imageFile", maxCount: 1 }
    ]),
    musicController.createMusic
);

router.post("/album", authArtist,
    upload.single("coverImage"),
    musicController.CreateAlbum
);

router.get("/my-tracks", authArtist, musicController.getMyTracks);

router.get("/", authUser, musicController.getAllMusics);

router.get("/albums", authUser, musicController.getAllAlbums);

router.get("/albums/:albumId", authUser, musicController.getAlbumById);

module.exports = router;