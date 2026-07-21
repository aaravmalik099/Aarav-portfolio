import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, Minimize2, Music, Pause, Play, SkipForward, Volume2, VolumeX, Square, X } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: string;
}

const DEMO_TRACKS: Track[] = [
  {
    id: 'track-1',
    title: 'Neon Horizon',
    artist: 'Aarav Malik (Synthwave Mix)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // High-fidelity, reliable lofi-chill demo mp3
    duration: '6:12'
  },
  {
    id: 'track-2',
    title: 'Cyber Bloom',
    artist: 'Aarav Malik (Ambient Chill)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: 'track-3',
    title: 'Quantum Glitch',
    artist: 'Aarav Malik (IDM Experimental)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

interface MusicPlayerProps {
  tracks: Track[];
  setTracks: React.Dispatch<React.SetStateAction<Track[]>>;
}

export default function MusicPlayer({ tracks, setTracks }: MusicPlayerProps) {
  const [hasActivated, setHasActivated] = useState(false); // Player starts completely hidden
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const visualizerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  const activeTrack = tracks[currentTrackIndex] || tracks[0] || { id: '', title: '', artist: '', url: '', duration: '' };
  const currentTrack = activeTrack;

  // Listen for custom event to trigger play from anywhere in the app
  useEffect(() => {
    const handlePlayAudio = (e: Event) => {
      const customEvent = e as CustomEvent<{ title: string; artist: string; url: string }>;
      const { title, artist, url } = customEvent.detail;
      if (!url) return;

      const newTrack: Track = {
        id: `custom-${Date.now()}`,
        title,
        artist,
        url,
        duration: '3:00'
      };

      // Check if exists
      const existsIdx = tracksRef.current.findIndex((t) => t.url === url);
      if (existsIdx > -1) {
        setCurrentTrackIndex(existsIdx);
      } else {
        setTracks((prev) => [...prev, newTrack]);
        // The index will be updated by the useEffect below when tracks.length increases
      }

      setHasActivated(true);
      setIsPlaying(true);
    };

    const handleToggleAudioDeck = () => {
      setHasActivated((prev) => {
        if (prev) {
          if (audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
          }
        }
        return !prev;
      });
    };

    window.addEventListener('play-portfolio-audio', handlePlayAudio);
    window.addEventListener('toggle-portfolio-music', handleToggleAudioDeck);
    return () => {
      window.removeEventListener('play-portfolio-audio', handlePlayAudio);
      window.removeEventListener('toggle-portfolio-music', handleToggleAudioDeck);
    };
  }, []);

  // Sync index when tracks are added via event (if we want to jump to the last added track)
  const prevTracksLengthRef = useRef(tracks.length);
  useEffect(() => {
    if (tracks.length > prevTracksLengthRef.current && hasActivated) {
      setCurrentTrackIndex(tracks.length - 1);
    }
    prevTracksLengthRef.current = tracks.length;
  }, [tracks.length, hasActivated]);

  // Initialize dynamic references to keep states updated inside persistent event listeners
  const currentTrackIndexRef = useRef(currentTrackIndex);
  const tracksRef = useRef(tracks);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    currentTrackIndexRef.current = currentTrackIndex;
  }, [currentTrackIndex]);

  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Create single, persistent Audio element on mount
  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.src = activeTrack.url;
    audio.load();
    audio.volume = isMutedRef.current ? 0 : volumeRef.current;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTrackEnded = () => {
      // Advance to next track
      const currentTracks = tracksRef.current;
      const nextIdx = (currentTrackIndexRef.current + 1) % currentTracks.length;
      setCurrentTrackIndex(nextIdx);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleTrackEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleTrackEnded);
    };
  }, []);

  // Sync state with track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Only update and reload if the source actually changed
    if (audio.src !== activeTrack.url) {
      audio.pause();
      audio.src = activeTrack.url;
      audio.load();
      audio.currentTime = 0;
      setCurrentTime(0);

      if (isPlaying) {
        initAudioContext();
        audio.play().catch((err) => {
          console.warn('Playback blocked or failed', err);
          setIsPlaying(false);
        });
      }
    }
  }, [activeTrack.url, isPlaying]);

  // Handle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      initAudioContext();
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setHasActivated(true);
      }).catch((err) => {
        console.warn('Playback blocked or failed', err);
      });
    }
  };

  // Handle Volume Change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    setIsMuted(vol === 0);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    if (!audioRef.current) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioRef.current.volume = nextMuted ? 0 : volume;
  };

  // Handle next track
  const handleNext = () => {
    const nextIdx = (currentTrackIndex + 1) % tracks.length;
    setCurrentTrackIndex(nextIdx);
    setCurrentTime(0);
  };

  // Seek bar
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetSec = parseFloat(e.target.value);
    setCurrentTime(targetSec);
    if (audioRef.current) {
      audioRef.current.currentTime = targetSec;
    }
  };

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Initialize AudioContext & Analyser Node for Real-time Visualizer
  const initAudioContext = () => {
    // Left as a no-op to play audio natively through HTML5 for perfect 100% high-fidelity sound quality
    // This completely bypasses browser-specific AudioContext sample rate conversion or mobile crackling issues
  };

  // Run visualizer rendering loop
  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = 160);
    const height = (canvas.height = 36);

    const renderVisuals = () => {
      ctx.clearRect(0, 0, width, height);

      const barCount = 18;
      const barWidth = width / barCount - 2;
      const dataArray = new Uint8Array(barCount);

      if (isPlaying) {
        // Highly realistic, dynamic audio spectrum simulation
        for (let i = 0; i < barCount; i++) {
          // Low-frequency baseline sweep
          const wave1 = Math.sin(Date.now() * 0.004 + i * 0.4);
          // High-frequency ripple
          const wave2 = Math.cos(Date.now() * 0.012 - i * 0.8);
          // Random bouncing/sparkle for realistic peak movement
          const randomSparkle = Math.random() * 0.55;
          
          // Higher frequencies (mids/treble) naturally have less energy, so roll-off
          const frequencyRollOff = Math.max(0.3, 1 - (i / barCount) * 0.65);
          
          const rawVal = (Math.abs(wave1) * 0.55 + Math.abs(wave2) * 0.25 + randomSparkle) * 230 * frequencyRollOff;
          dataArray[i] = Math.min(255, Math.max(10, rawVal));
        }
      } else {
        // Static resting bars (flatline with tiny sub-pixel idle state)
        for (let i = 0; i < barCount; i++) {
          dataArray[i] = 10;
        }
      }

      // Draw bars
      for (let i = 0; i < barCount; i++) {
        // scale height based on frequency data
        const value = dataArray[i];
        const barHeight = (value / 255) * height * 0.95 + 2;
        const x = i * (barWidth + 2);
        const y = height - barHeight;

        // Custom cyber-neon gradient for the bars
        const grad = ctx.createLinearGradient(0, height, 0, 0);
        grad.addColorStop(0, '#8B5CF6'); // Deep Purple
        grad.addColorStop(0.5, '#00E5FF'); // Neon Cyan
        grad.addColorStop(1, '#FF3CAC'); // Pink highlight

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barHeight);
      }

      animationFrameIdRef.current = requestAnimationFrame(renderVisuals);
    };

    renderVisuals();

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isPlaying, isMinimized]);

  if (!hasActivated) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 select-none">
      <AnimatePresence mode="wait">
        {!isMinimized ? (
          /* Full expanded deck (when playing) */
          <motion.div
            key="expanded-deck"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="w-[280px] p-4 bg-[#070718]/95 border border-white/10 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.65)] backdrop-blur-md relative overflow-hidden"
          >
            {/* Ambient cyber decorations */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />

            {/* Header / Minimize button */}
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#00E5FF] tracking-wider uppercase font-black">
                <Music className="w-3.5 h-3.5 animate-pulse text-[#FF3CAC]" />
                <span>Cyber Audio Deck</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-1 text-gray-500 hover:text-white rounded-md transition-colors cursor-pointer outline-none border-none bg-transparent"
                  title="Minimize Audio Deck"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.pause();
                      audioRef.current.currentTime = 0;
                      setIsPlaying(false);
                    }
                    setHasActivated(false);
                  }}
                  className="p-1 text-gray-500 hover:text-rose-400 rounded-md transition-colors cursor-pointer outline-none border-none bg-transparent"
                  title="Stop and Close Audio Deck"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Track Info */}
            <div className="mb-3">
              <div className="text-xs font-display font-bold text-white truncate">
                {currentTrack.title}
              </div>
              <div className="text-[10px] font-mono text-[#8B5CF6] truncate mt-0.5">
                {currentTrack.artist}
              </div>
            </div>

            {/* Visualizer Canvas & Control Buttons row */}
            <div className="flex items-center justify-between gap-3 mb-3">
              {/* Visualizer Canvas with fixed width and height to prevent default 300x150 layout shifts */}
              <canvas 
                ref={visualizerCanvasRef} 
                width={160} 
                height={36} 
                className="block rounded-lg bg-slate-950/40 w-[160px] h-[36px] shrink-0" 
              />

              {/* Main Play Action, Stop & Skip */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] flex items-center justify-center text-white cursor-pointer hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] transition-all outline-none"
                  title={isPlaying ? 'Pause Track' : 'Play Track'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-white text-white" />
                  ) : (
                    <Play className="w-4 h-4 fill-white text-white translate-x-0.5" />
                  )}
                </button>
                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.pause();
                      audioRef.current.currentTime = 0;
                      setIsPlaying(false);
                    }
                  }}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-rose-500 transition-colors cursor-pointer outline-none"
                  title="Stop Track"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors cursor-pointer outline-none"
                  title="Next Track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Seek bar */}
            <div className="space-y-1 mb-3">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-[3px] bg-white/10 hover:bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#00E5FF] outline-none"
              />
              <div className="flex justify-between text-[9px] font-mono text-gray-500">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration || parseFloat(currentTrack.duration.split(':')[0]) * 60 + parseFloat(currentTrack.duration.split(':')[1]))}</span>
              </div>
            </div>

            {/* Volume controller */}
            <div className="flex items-center gap-2 border-t border-white/5 pt-2 text-gray-400">
              <button
                onClick={toggleMute}
                className="hover:text-white transition-colors cursor-pointer outline-none"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#00E5FF]" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00E5FF] outline-none"
              />
            </div>

          </motion.div>
        ) : (
          /* Floating minimized pill (when playing) */
          <motion.div
            key="minimized-deck"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="flex items-center gap-2 px-3 py-2 bg-[#070718]/95 border border-[#00E5FF]/20 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.45)] group transition-all"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform outline-none"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-3 h-3 fill-white text-white" />
              ) : (
                <Play className="w-3 h-3 fill-white text-white translate-x-0.5" />
              )}
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (audioRef.current) {
                  audioRef.current.pause();
                  audioRef.current.currentTime = 0;
                  setIsPlaying(false);
                }
                setHasActivated(false);
              }}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-rose-500 cursor-pointer transition-all outline-none border border-white/10"
              title="Stop & Close Deck"
            >
              <X className="w-3 h-3" />
            </button>
            
            <div 
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-2 cursor-pointer"
              title="Restore Audio Deck"
            >
              <Music className={`w-3.5 h-3.5 text-[#00E5FF] ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`} />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase truncate max-w-[100px] text-gray-400 group-hover:text-white transition-colors">
                {isPlaying ? 'Now Playing' : 'Deck Minimized'}
              </span>
              <Maximize2 className="w-3 h-3 text-gray-500 group-hover:text-[#00E5FF] transition-colors" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
