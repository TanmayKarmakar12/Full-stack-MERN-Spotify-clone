import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Play, Disc } from 'lucide-react';
import api from '../api/axios';
import { playTrack } from '../store/playerSlice';

export default function AlbumDetails() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    api.get(`/music/albums/${albumId}`).then((res) => setAlbum(res.data.album));
  }, [albumId]);

  if (!album) return <div className="p-8 text-zinc-400">Loading album...</div>;

  return (
    <div className="p-8 text-white pb-28">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <div className="w-44 h-44 bg-linear-to-br from-emerald-700 to-zinc-800 rounded-lg shadow-xl flex items-center justify-center overflow-hidden shrink-0">
          {album.coverImage ? (
            <img
              src={album.coverImage}
              alt={album.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Disc size={64} className="text-white/80" />
          )}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-zinc-400">Album</p>
          <h1 className="text-4xl font-bold mt-1 mb-3">{album.title}</h1>
          <p className="text-sm text-zinc-300">
            By <span className="font-semibold">{album.artist?.username}</span> • {album.music?.length || 0} songs
          </p>
        </div>
      </div>

      {/* Tracklist */}
      <div className="space-y-2">
        {album.music?.map((track, index) => (
          <div
            key={track._id}
            onClick={() => dispatch(playTrack({ track, queue: album.music }))}
            className="flex items-center justify-between p-3 rounded-md hover:bg-zinc-800/70 cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-zinc-400 w-5 text-sm group-hover:hidden">{index + 1}</span>
              <Play size={16} className="text-green-500 hidden group-hover:block w-5" />
              {track.coverImage && (
                <img
                  src={track.coverImage}
                  alt={track.title}
                  className="w-10 h-10 rounded object-cover shrink-0"
                />
              )}
              <div>
                <p className="font-medium">{track.title}</p>
                <p className="text-xs text-zinc-400">{album.artist?.username}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}