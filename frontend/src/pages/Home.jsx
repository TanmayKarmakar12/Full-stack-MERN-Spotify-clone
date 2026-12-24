import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Disc, Music, Play, Search, X } from 'lucide-react';
import api from '../api/axios';
import { playTrack } from '../store/playerSlice';

export default function Home() {
  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    api
      .get('/music/albums')
      .then((res) => setAlbums(res.data.albums || []))
      .catch((err) => console.error('Albums fetch error:', err.response?.data || err.message));

    api
      .get('/music')
      .then((res) => setSongs(res.data.music || []))
      .catch((err) => console.error('Songs fetch error:', err.response?.data || err.message));
  }, []);
  const filteredSongs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return songs.filter((track) => {
      const titleMatch = track.title?.toLowerCase().includes(query);
      const artistMatch = track.artist?.username?.toLowerCase().includes(query);
      return titleMatch || artistMatch;
    });
  }, [songs, searchQuery]);

  const trimmedQuery = searchQuery.trim();

  return (
    <div className="p-8 text-white pb-28 space-y-10">
      {/* Search Music Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-2xl font-bold">Search Music</h2>
          {trimmedQuery && (
            <span className="text-sm text-zinc-400">
              {filteredSongs.length} {filteredSongs.length === 1 ? 'result' : 'results'} for &ldquo;{trimmedQuery}&rdquo;
            </span>
          )}
        </div>

        <div className="relative max-w-xl">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by song title or artist..."
            aria-label="Search music"
            className="w-full bg-zinc-900 text-white placeholder-zinc-400 pl-11 pr-10 py-3 rounded-full border border-zinc-800 focus:outline-none focus:border-green-500 transition text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {trimmedQuery && (
          <div className="pt-1">
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredSongs.map((track) => (
                  <div
                    key={track._id}
                    onClick={() => dispatch(playTrack({ track, queue: filteredSongs }))}
                    className="flex items-center justify-between bg-zinc-900/80 hover:bg-zinc-800 p-3 rounded-lg cursor-pointer group transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-12 h-12 bg-zinc-800 rounded overflow-hidden shrink-0 flex items-center justify-center">
                        {track.coverImage ? (
                          <img
                            src={track.coverImage}
                            alt={track.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Music size={18} className="text-zinc-400" />
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                          <Play size={16} className="text-green-400 fill-green-400" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium truncate">{track.title}</p>
                        <p className="text-xs text-zinc-400 truncate">
                          {track.artist?.username || 'Unknown Artist'}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs text-green-500 opacity-0 group-hover:opacity-100 font-semibold px-2 shrink-0">
                      Play
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-6 text-center text-zinc-400 text-sm">
                No tracks found matching &ldquo;{trimmedQuery}&rdquo;.
              </div>
            )}
          </div>
        )}
      </section>

      {/* Albums Section */}
      <section>
        <h2 className="text-2xl font-bold mb-5">Popular Albums</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {albums.map((album) => (
            <Link
              key={album._id}
              to={`/album/${album._id}`}
              className="bg-zinc-900/80 hover:bg-zinc-800 p-4 rounded-xl transition group min-w-0"
            >
              <div className="aspect-square bg-linear-to-br from-emerald-800 to-zinc-800 rounded-lg mb-3 flex items-center justify-center shadow-md overflow-hidden">
                {album.coverImage ? (
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                ) : (
                  <Disc size={44} className="text-white/70 group-hover:scale-105 transition" />
                )}
              </div>
              <h3 className="font-semibold truncate">{album.title}</h3>
              <p className="text-xs text-zinc-400 truncate mt-1">
                {album.artist?.username || 'Unknown Artist'}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* All Songs Section */}
      <section>
        <h2 className="text-2xl font-bold mb-5">All Tracks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {songs.map((track) => (
            <div
              key={track._id}
              onClick={() => dispatch(playTrack({ track, queue: songs }))}
              className="flex items-center justify-between bg-zinc-900/60 hover:bg-zinc-800 p-3 rounded-lg cursor-pointer group transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 bg-zinc-800 rounded overflow-hidden shrink-0 flex items-center justify-center">
                  {track.coverImage ? (
                    <img
                      src={track.coverImage}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Music size={18} className="text-zinc-400" />
                  )}

                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <Play size={16} className="text-green-400 fill-green-400" />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-medium truncate">{track.title}</p>
                  <p className="text-xs text-zinc-400 truncate">
                    {track.artist?.username || 'Unknown Artist'}
                  </p>
                </div>
              </div>

              <span className="text-xs text-green-500 opacity-0 group-hover:opacity-100 font-semibold px-2 shrink-0">
                Play
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}