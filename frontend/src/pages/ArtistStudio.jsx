import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';

export default function ArtistStudio() {
  // Upload Track state
  const [songTitle, setSongTitle] = useState('');
  const [musicFile, setMusicFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Create Album state
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumCoverImage, setAlbumCoverImage] = useState(null);
  const [mySongs, setMySongs] = useState([]);
  const [selectedSongs, setSelectedSongs] = useState([]);
  const [creatingAlbum, setCreatingAlbum] = useState(false);

  const fetchMySongs = () => {
    api
      .get('/music/my-tracks')
      .then((res) => setMySongs(res.data.music || []))
      .catch((err) => {
        console.error('Error fetching your songs:', err);
        toast.error(err.response?.data?.message || 'Failed to load your tracks');
      });
  };

  useEffect(() => {
    fetchMySongs();
  }, []);

  const handleUploadMusic = async (e) => {
    e.preventDefault();
    if (!songTitle.trim() || !musicFile || !imageFile) {
      toast.warning('Please provide a song title, audio file, and cover image');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('title', songTitle.trim());
      formData.append('musicFile', musicFile);
      formData.append('imageFile', imageFile);

      await api.post('/music/upload', formData);

      setSongTitle('');
      setMusicFile(null);
      setImageFile(null);
      e.target.reset();
      fetchMySongs();
      toast.success('Music uploaded Successfully.');
    } catch (err) {
      console.error('Upload music error:', err);
      toast.error(err.response?.data?.message || 'Failed to upload the Music');
    } finally {
      setUploading(false);
    }
  };

  const toggleSongSelection = (id) => {
    setSelectedSongs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCreateAlbum = async (e) => {
    e.preventDefault();
    if (!albumTitle.trim() || !albumCoverImage || selectedSongs.length === 0) {
      toast.warning('Please enter an album title, cover photo, and select at least one song');
      return;
    }

    setCreatingAlbum(true);
    try {
      const formData = new FormData();
      formData.append('title', albumTitle.trim());
      formData.append('coverImage', albumCoverImage);
      formData.append('music', JSON.stringify(selectedSongs));

      await api.post('/music/album', formData);

      setAlbumTitle('');
      setAlbumCoverImage(null);
      setSelectedSongs([]);
      e.target.reset();
      toast.success('Album created Successfully!');
    } catch (err) {
      console.error('Create album error:', err);
      toast.error(err.response?.data?.message || 'Failed to create album');
    } finally {
      setCreatingAlbum(false);
    }
  };

  return (
    <div className="p-8 text-white grid md:grid-cols-2 gap-8 pb-28">
      {/* Upload Music Form */}
      <form onSubmit={handleUploadMusic} className="bg-zinc-900 p-6 rounded-xl space-y-4">
        <h2 className="text-xl font-bold">Upload New Track</h2>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Song Title</label>
          <input
            type="text"
            placeholder="Song Title"
            value={songTitle}
            onChange={(e) => setSongTitle(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-green-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Audio File (musicFile)</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setMusicFile(e.target.files?.[0] || null)}
            className="w-full text-sm text-zinc-400 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700"
            required
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Track Cover Image (imageFile)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="w-full text-sm text-zinc-400 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700"
            required
          />
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-3 bg-green-500 text-black font-bold rounded-full hover:bg-green-400 disabled:opacity-50 transition"
        >
          {uploading ? 'Uploading to ImageKit...' : 'Upload Track'}
        </button>
      </form>

      {/* Create Album Form */}
      <form onSubmit={handleCreateAlbum} className="bg-zinc-900 p-6 rounded-xl space-y-4">
        <h2 className="text-xl font-bold">Create Album</h2>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Album Title</label>
          <input
            type="text"
            placeholder="Album Title"
            value={albumTitle}
            onChange={(e) => setAlbumTitle(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-green-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Album Cover Photo (coverImage)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setAlbumCoverImage(e.target.files?.[0] || null)}
            className="w-full text-sm text-zinc-400 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700"
            required
          />
        </div>

        <div className="max-h-48 overflow-y-auto space-y-2 border border-zinc-800 p-3 rounded">
          <p className="text-xs text-zinc-400 mb-2">Select your tracks to include:</p>
          {mySongs.length === 0 ? (
            <p className="text-xs text-zinc-500">
              You haven&apos;t uploaded any tracks yet. Upload a track first to create an album.
            </p>
          ) : (
            mySongs.map((song) => (
              <label key={song._id} className="flex items-center gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSongs.includes(song._id)}
                  onChange={() => toggleSongSelection(song._id)}
                  className="accent-green-500"
                />
                <span className="truncate">{song.title}</span>
              </label>
            ))
          )}
        </div>

        <button
          type="submit"
          disabled={creatingAlbum || selectedSongs.length === 0}
          className="w-full py-3 bg-green-500 text-black font-bold rounded-full hover:bg-green-400 disabled:opacity-50 transition"
        >
          {creatingAlbum ? 'Publishing Album...' : 'Publish Album'}
        </button>
      </form>
    </div>
  );
}