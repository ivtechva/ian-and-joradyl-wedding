import { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipForward,
  Music,
  Repeat,
  Sparkles,
  Upload,
  Check,
  X,
  Disc3,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import {
  weddingAudio,
  PRIMARY_LOOP_TRACKS,
  CLASSICAL_TRACKS,
  WeddingTrack
} from '../utils/audioPlayer';

interface MusicPlayerProps {
  autoPlayTrigger: boolean;
}

export default function MusicPlayer({ autoPlayTrigger }: MusicPlayerProps) {
  const [state, setState] = useState(() => weddingAudio.getState());
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'how-to' | 'custom'>('presets');
  const [showTapPrompt, setShowTapPrompt] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return weddingAudio.subscribe(() => {
      setState(weddingAudio.getState());
    });
  }, []);

  useEffect(() => {
    if (autoPlayTrigger) {
      weddingAudio.forcePlay();
    }
  }, [autoPlayTrigger]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!weddingAudio.getState().isPlaying) {
        setShowTapPrompt(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (state.isPlaying) {
      setShowTapPrompt(false);
    }
  }, [state.isPlaying]);

  const handleTogglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    weddingAudio.togglePlay();
  };

  const handleForcePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    weddingAudio.forcePlay();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    weddingAudio.toggleMute();
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    weddingAudio.nextTrack();
  };

  const handleSelectTrack = (track: WeddingTrack) => {
    weddingAudio.setTrack(track);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    weddingAudio.setTrack({
      id: `custom-${Date.now()}`,
      title: customTitle.trim() || 'Custom Wedding Song',
      artist: 'Selected Track',
      src: customUrl.trim(),
      type: 'custom'
    });
    setModalOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const title = file.name.replace(/\.[^/.]+$/, '');
    weddingAudio.setTrack({
      id: `file-${Date.now()}`,
      title,
      artist: 'Local Audio File',
      src: url,
      type: 'custom'
    });
    setModalOpen(false);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const { isPlaying, volume, isMuted, currentTrack } = state;

  return (
    <>
      {showTapPrompt && !isPlaying && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-bounce max-w-sm px-3 select-none">
          <button
            onClick={handleForcePlay}
            className="flex items-center gap-2 bg-[#14261c]/95 text-white px-4 py-2 rounded-full shadow-2xl border border-amber-300/60 backdrop-blur-md hover:scale-105 transition-all text-xs font-serif tracking-wide cursor-pointer"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
            </span>
            <span className="text-amber-200 font-semibold">▶ Tap to Play:</span>
            <span className="truncate max-w-[170px]">{currentTrack.title}</span>
          </button>
        </div>
      )}

      {/* Compact Floating Gold Vinyl Player (never overlaps mobile UI) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 select-none">
        {expanded && (
          <div className="w-64 max-w-[calc(100vw-2rem)] bg-[#14261c]/95 text-white p-3 rounded-2xl shadow-[var(--shadow-elevated)] backdrop-blur-md border border-amber-400/40 animate-fade-in-up">
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-serif tracking-wide text-amber-200 font-semibold truncate">
                    {currentTrack.title}
                  </span>
                  {isPlaying && (
                    <div className="flex items-end gap-[2px] h-3 w-3 shrink-0">
                      <span className="w-[2px] bg-amber-300 rounded-full animate-sound-1" />
                      <span className="w-[2px] bg-amber-300 rounded-full animate-sound-2" />
                      <span className="w-[2px] bg-amber-300 rounded-full animate-sound-3" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-white/70 truncate mt-0.5">
                  <span className="truncate">{currentTrack.artist}</span>
                  <span
                    className="text-amber-300 font-mono text-[9px] bg-amber-400/20 px-1 py-0.5 rounded flex items-center gap-0.5 shrink-0"
                    title="Continuous 2-song wedding loop"
                  >
                    <Repeat className="w-2.5 h-2.5 text-amber-300" />
                    {state.trackIndex ? `${state.trackIndex}/2` : 'Loop'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Hide music controls"
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer touch-manipulation shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-white/15">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-500/25 hover:bg-amber-500/40 text-amber-200 border border-amber-400/40 transition-colors cursor-pointer touch-manipulation"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-amber-200" />
                ) : (
                  <Play className="w-4 h-4 fill-amber-200 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                title={isMuted ? 'Unmute' : 'Mute'}
                className="flex items-center justify-center w-9 h-9 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer touch-manipulation"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-red-300" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-200" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Skip to next song early"
                title="Skip to next song"
                className="flex items-center justify-center w-9 h-9 rounded-full text-white/85 hover:text-amber-200 hover:bg-white/10 transition-colors cursor-pointer touch-manipulation"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  setModalOpen(true);
                }}
                aria-label="Music settings and track list"
                title="Music Settings"
                className="flex items-center gap-1 px-2.5 h-9 rounded-full text-[11px] font-sans font-medium bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 border border-amber-400/35 transition-all cursor-pointer touch-manipulation"
              >
                <Music className="w-3.5 h-3.5" />
                <span>Tracks</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1.5 bg-[#14261c]/90 hover:bg-[#14261c] p-1 rounded-full shadow-[var(--shadow-elevated)] backdrop-blur-md border border-amber-400/40">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse music player' : 'Expand music player'}
            title={expanded ? 'Hide controls' : 'More controls'}
            className="flex items-center justify-center w-8 h-8 rounded-full text-amber-200/90 hover:text-amber-100 hover:bg-white/10 transition-colors cursor-pointer touch-manipulation"
          >
            {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            title={isPlaying ? 'Pause music' : 'Play music'}
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-amber-700 via-amber-500 to-amber-200 p-0.5 shadow-md group cursor-pointer touch-manipulation"
          >
            <div
              className={`w-full h-full rounded-full bg-[#1e293b] flex items-center justify-center border border-amber-300/40 relative overflow-hidden ${
                isPlaying ? 'animate-spin-slow' : 'ring-2 ring-amber-400/80 animate-pulse'
              }`}
            >
              <div className="absolute inset-1 rounded-full border border-white/10" />
              <div className="absolute inset-2 rounded-full border border-white/10" />
              <div className="w-3 h-3 rounded-full bg-amber-400 flex items-center justify-center shadow-inner">
                <div className="w-1 h-1 rounded-full bg-black/80" />
              </div>
            </div>

            <div
              className={`absolute inset-0 rounded-full bg-black/35 flex items-center justify-center transition-opacity ${
                isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 text-white fill-white" />
              ) : (
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              )}
            </div>

            {isPlaying && (
              <>
                <span className="absolute -top-1.5 left-1.5 text-amber-200 text-[10px] font-bold pointer-events-none animate-music-note-1">
                  ♪
                </span>
                <span className="absolute -top-2 right-0.5 text-amber-300 text-[10px] font-bold pointer-events-none animate-music-note-2">
                  ♫
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Music Settings Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md sm:max-w-lg bg-[#f9fafb] text-[#14261c] border border-[#cbd5d1] shadow-[var(--shadow-elevated)] rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
              aria-label="Close music settings"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-primary font-bold leading-tight">
                  Wedding Background Music
                </h3>
                <p className="text-xs text-muted-foreground">
                  Select a melody or control volume
                </p>
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-border shadow-sm flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between">
                <button
                  onClick={handleTogglePlay}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-all cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-white" /> Pause Music
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" /> Play Music Now
                    </>
                  )}
                </button>
                <div className="flex items-center gap-1 text-xs text-primary font-medium">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? 'bg-green-600 animate-pulse' : 'bg-muted-foreground'
                    }`}
                  />
                  <span>{isPlaying ? 'Currently Playing' : 'Paused'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1 border-t border-border">
                <button
                  onClick={handleToggleMute}
                  className="text-primary hover:text-accent transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-red-500" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Volume</span>
                    <span>{isMuted ? '0%' : `${Math.round(volume * 100)}%`}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={isMuted ? 0 : Math.round(volume * 100)}
                    onChange={(e) => weddingAudio.setVolume(Number(e.target.value) / 100)}
                    className="w-full accent-[#366e4f] cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-border flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary truncate max-w-[170px]">
                    {currentTrack.title}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {formatTime(state.currentTime || 0)} / {formatTime(state.duration || 258)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.floor(state.duration || 258)}
                  step={1}
                  value={Math.floor(state.currentTime || 0)}
                  onChange={(e) => weddingAudio.seek(Number(e.target.value))}
                  className="w-full accent-[#366e4f] cursor-pointer"
                />
                <div className="flex justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => weddingAudio.jumpNearEnd(5)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 border border-amber-300 text-[11px] font-semibold transition-all cursor-pointer shadow-xs"
                    title="Fast-forward to the final 5 seconds to test auto-advance"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Test Auto-Switch (Jump to last 5s)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 w-full bg-muted/60 p-1 rounded-xl mt-3 gap-1">
              <button
                onClick={() => setActiveTab('presets')}
                className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  activeTab === 'presets'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                🎶 Track List
              </button>
              <button
                onClick={() => setActiveTab('how-to')}
                className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  activeTab === 'how-to'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                📖 Information
              </button>
              <button
                onClick={() => setActiveTab('custom')}
                className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  activeTab === 'custom'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ✨ Custom File
              </button>
            </div>

            {activeTab === 'presets' && (
              <div className="space-y-3 pt-3">
                <div className="flex items-center justify-between text-xs px-0.5">
                  <span className="font-semibold text-foreground flex items-center gap-1.5">
                    <Repeat className="w-3.5 h-3.5 text-primary" />
                    Continuous 2-Song Wedding Loop:
                  </span>
                  <span className="text-[10px] bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-full">
                    Auto-loops 1 🔁 2
                  </span>
                </div>

                <div className="space-y-2">
                  {PRIMARY_LOOP_TRACKS.map((track, idx) => {
                    const active = currentTrack.id === track.id;
                    return (
                      <button
                        key={track.id}
                        onClick={() => handleSelectTrack(track)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-primary/10 border-primary text-primary font-medium shadow-sm ring-1 ring-primary/30'
                            : 'bg-white hover:bg-muted/40 border-border text-foreground'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-serif text-xs font-bold ${
                              active ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {active && isPlaying ? (
                              <Disc3 className="w-4 h-4 animate-spin-slow" />
                            ) : (
                              <span>{idx + 1}</span>
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-semibold">{track.title}</div>
                            <div className="text-xs text-muted-foreground">{track.artist}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {active ? (
                            <div className="flex items-center gap-1 text-xs text-primary font-semibold">
                              <Check className="w-4 h-4" />
                              <span>Playing</span>
                            </div>
                          ) : (
                            <span className="text-[10px] text-muted-foreground hover:text-foreground">
                              Tap to play
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-border mt-3">
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block mb-2 px-0.5">
                    Optional Classical Melodies
                  </span>
                  <div className="space-y-1.5">
                    {CLASSICAL_TRACKS.map((track) => {
                      const active = currentTrack.id === track.id;
                      return (
                        <button
                          key={track.id}
                          onClick={() => handleSelectTrack(track)}
                          className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer text-xs ${
                            active
                              ? 'bg-primary/10 border-primary text-primary font-medium'
                              : 'bg-white/80 hover:bg-muted/30 border-border/80 text-foreground'
                          }`}
                        >
                          <div>
                            <div className="font-medium">{track.title}</div>
                            <div className="text-[11px] text-muted-foreground">{track.artist}</div>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'how-to' && (
              <div className="space-y-3 pt-3 text-sm">
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Continuous 2-Song Wedding Loop</span>
                  </div>
                  <p className="text-xs text-amber-800/90 leading-relaxed">
                    The player automatically plays <strong>“On This Day”</strong> (David Pomeranz), and as soon as it ends, immediately proceeds to <strong>“A Thousand Years”</strong> (Christina Perri). When that finishes, it loops back seamlessly so romantic music plays throughout your guests’ visit!
                  </p>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex gap-2.5 p-2.5 bg-white rounded-lg border border-border">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0">
                      ✓
                    </span>
                    <div>
                      <span className="font-semibold text-foreground">Auto-play Unlocked on Open</span>
                      <p className="text-muted-foreground mt-0.5">
                        Clicking the “Open” seal instantly starts the song with no extra taps required.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 p-2.5 bg-white rounded-lg border border-border">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0">
                      ✓
                    </span>
                    <div>
                      <span className="font-semibold text-foreground">Floating Vinyl Controls</span>
                      <p className="text-muted-foreground mt-0.5">
                        Guests can mute or pause anytime using the gold vinyl player in the bottom right corner.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'custom' && (
              <div className="space-y-4 pt-3">
                <div className="bg-white p-3.5 rounded-xl border border-border">
                  <span className="font-semibold text-xs text-foreground block mb-1">
                    Preview Another Song from your Device
                  </span>
                  <p className="text-xs text-muted-foreground mb-3">
                    Upload an audio file to test it right now in your browser:
                  </p>
                  <input
                    type="file"
                    accept="audio/*"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose Audio File (.mp3, .m4a, .wav)</span>
                  </button>
                </div>

                <form
                  onSubmit={handleCustomSubmit}
                  className="bg-white p-3.5 rounded-xl border border-border space-y-2.5"
                >
                  <span className="font-semibold text-xs text-foreground block">
                    Or Paste an Online MP3 URL
                  </span>
                  <input
                    type="text"
                    placeholder="Song Title (e.g. A Thousand Years)"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-input focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="https://example.com/my-song.mp3"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 rounded-lg border border-input focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                    />
                    <button
                      type="submit"
                      disabled={!customUrl.trim()}
                      className="px-3 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
