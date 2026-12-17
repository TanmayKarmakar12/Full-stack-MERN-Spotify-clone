import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { togglePlay, playNext, playPrev } from '../store/playerSlice';

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function MusicPlayer() {
  const { currentTrack, isPlaying } = useSelector((state) => state.player);
  const dispatch = useDispatch();
  const audioRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [currentTrack, isPlaying]);

  if (!currentTrack) return null;

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    const newTime = clickPosition * duration;
    
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-900 border-t border-zinc-800 px-6 flex items-center justify-between text-white z-50">
      <audio
        ref={audioRef}
        src={currentTrack.uri}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => dispatch(playNext())}
      />

      {/* Track Info */}
      <div className="w-1/3 truncate">
        <p className="font-semibold text-sm truncate">{currentTrack.title}</p>
        <p className="text-xs text-zinc-400 truncate">{currentTrack.artist?.username || 'Artist'}</p>
      </div>

      {/* Playback Controls & Scrubber */}
      <div className="w-1/3 flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-5">
          {/* Previous Track Button */}
          <button 
            onClick={() => dispatch(playPrev())} 
            className="text-zinc-400 hover:text-white transition"
            title="Previous Track"
          >
            <SkipBack size={20} />
          </button>

          {/* Play / Pause Button */}
          <button
            onClick={() => dispatch(togglePlay())}
            className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>

          {/* Next Track Button */}
          <button 
            onClick={() => dispatch(playNext())} 
            className="text-zinc-400 hover:text-white transition"
            title="Next Track"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Time and Interactive Progress Bar */}
        <div className="w-full max-w-md flex items-center gap-3 text-xs text-zinc-400">
          <span className="w-9 text-right">{formatTime(currentTime)}</span>
          <div
            onClick={handleSeek}
            className="flex-1 bg-zinc-700 h-1.5 rounded-full overflow-hidden cursor-pointer relative group py-1 -my-1"
          >
            <div
              className="bg-white group-hover:bg-green-500 h-1.5 rounded-full transition-all relative"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="w-9">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="w-1/3 flex justify-end items-center gap-2 text-zinc-400">
        <Volume2 size={18} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          defaultValue="1"
          onChange={(e) => {
            if (audioRef.current) audioRef.current.volume = e.target.value;
          }}
          className="w-24 accent-green-500 cursor-pointer"
        />
      </div>
    </div>
  );
}