const musicModel = require('../models/music.model');
const { uploadFile } = require('../services/storage.service');
const albumModel = require('../models/album.model');

async function createMusic(req, res) {
    try {
        const { title } = req.body;
        const musicFile = req.files?.musicFile?.[0];
        const imageFile = req.files?.imageFile?.[0];

        if (!musicFile) {
            return res.status(400).json({
                message: "Music file is required"
            });
        }

        if (!imageFile) {
            return res.status(400).json({
                message: "Cover image is required"
            });
        }

        const audioResult = await uploadFile(musicFile.buffer.toString('base64'));
        const imageResult = await uploadFile(imageFile.buffer.toString('base64'));

        const music = await musicModel.create({
            uri: audioResult.url,
            coverImage: imageResult.url,
            title,
            artist: req.user.id,
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                coverImage: music.coverImage,
                title: music.title,
                artist: music.artist
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to create music"
        });
    }
}

async function CreateAlbum(req, res) {
    try {
        const { title, music } = req.body || {};
        const file = req.file;
        const artistId = req.user.id;

        if (!title) {
            return res.status(400).json({ message: "Album title is required" });
        }

        if (!file) {
            return res.status(400).json({ message: "Album cover image is required" });
        }

        let parsedMusic = music;
        if (typeof music === 'string') {
            try {
                parsedMusic = JSON.parse(music);
            } catch {
                parsedMusic = music ? [music] : [];
            }
        }

        const musicIds = Array.isArray(parsedMusic)
            ? [...new Set(parsedMusic.filter(Boolean))]
            : [];

        if (musicIds.length === 0) {
            return res.status(400).json({
                message: "Please select at least one of your own tracks"
            });
        }

        // Only match tracks that exist AND belong to the logged-in artist
        const ownedTracks = await musicModel.find({
            _id: { $in: musicIds },
            artist: artistId,
        });

        if (ownedTracks.length !== musicIds.length) {
            return res.status(403).json({
                message: "You cannot create an album using another artist's songs"
            });
        }

        const imageResult = await uploadFile(file.buffer.toString('base64'));

        const album = await albumModel.create({
            title,
            coverImage: imageResult.url,
            artist: artistId,
            music: ownedTracks.map((t) => t._id),
        });

        return res.status(201).json({
            message: "Album Created successfully",
            album: {
                id: album._id,
                title: album.title,
                coverImage: album.coverImage,
                artist: album.artist,
                music: album.music,
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to create album" });
    }
}

async function getMyTracks(req, res) {
    try {
        const tracks = await musicModel
            .find({ artist: req.user.id })
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Artist tracks fetched successfully",
            music: tracks,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to fetch artist tracks" });
    }
}

async function getAllMusics(req, res) {
    const music = await musicModel.find().populate("artist", "username email");

    res.status(200).json({
        message: "Music fetched successfully",
        music: music,
    });
}

async function getAllAlbums(req, res) {
    const albums = await albumModel
        .find()
        .populate("artist", "username email")
        .populate("music")
        .select("title coverImage artist music");

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    });
}

async function getAlbumById(req, res) {
    const albumId = req.params.albumId;

    const album = await albumModel
        .findById(albumId)
        .populate("artist", "username email")
        .populate({
            path: "music",
            populate: { path: "artist", select: "username email" }
        });

    return res.status(200).json({
        message: "Album fetched successfully",
        album: album
    });
}

module.exports = {
    createMusic,
    CreateAlbum,
    getMyTracks,
    getAllMusics,
    getAllAlbums,
    getAlbumById
};