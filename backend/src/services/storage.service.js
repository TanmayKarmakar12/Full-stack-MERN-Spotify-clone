const {ImageKit} = require('@imagekit/nodejs')

const ImageKitClient = new ImageKit({
    privateKey: "private_ub5Vpkh80smeHZlGufoaXVYQBx0=",

})

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName: "music_" + Date.now(),
        folder: "spotify-clone/music"
    })

    return result;
}

module.exports = {uploadFile};