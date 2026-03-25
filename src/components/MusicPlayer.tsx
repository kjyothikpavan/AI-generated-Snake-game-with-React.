import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music as MusicIcon, Music2 } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Dreamer",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/300/300"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Retro Future",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black p-8 pixel-border flex flex-col gap-8 font-pixel">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-6">
        <div className="relative w-24 h-24 overflow-hidden flex-shrink-0 border-2 border-glitch-magenta">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className={`w-full h-full object-cover grayscale contrast-200 ${isPlaying ? 'animate-pulse' : ''}`}
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex-grow overflow-hidden">
          <h3 className="text-lg font-bold text-glitch-cyan truncate glitch-tear" data-text={currentTrack.title.toUpperCase()}>{currentTrack.title.toUpperCase()}</h3>
          <p className="text-glitch-magenta text-[8px] truncate tracking-widest uppercase mt-1">SOURCE: {currentTrack.artist}</p>
        </div>
        
        <div className="flex-shrink-0">
          <Music2 className="text-glitch-yellow w-8 h-8" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-4 w-full bg-slate-900 overflow-hidden border border-glitch-cyan">
          <div 
            className="h-full bg-glitch-cyan transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[8px] text-glitch-cyan font-mono tracking-tighter">
          <span>T_ELAPSED: {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : "0:00"}</span>
          <span>T_REMAIN: {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) + ":" + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : "3:45"}</span>
        </div>
      </div>

      <div className="border-2 border-glitch-magenta p-6 bg-glitch-magenta/5">
        <div className="flex items-center justify-center gap-10">
          <button 
            onClick={skipBack}
            className="text-glitch-cyan hover:text-glitch-magenta transition-all"
          >
            <SkipBack size={32} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 bg-glitch-cyan flex items-center justify-center text-black hover:bg-glitch-magenta transition-all"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          
          <button 
            onClick={skipForward}
            className="text-glitch-cyan hover:text-glitch-magenta transition-all"
          >
            <SkipForward size={32} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 text-glitch-cyan/60">
        <Volume2 size={20} />
        <div className="h-2 flex-grow bg-slate-900 border border-glitch-cyan">
          <div className="h-full w-2/3 bg-glitch-magenta/40" />
        </div>
      </div>
    </div>
  );
};
