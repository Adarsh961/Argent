import { useState, useEffect, useRef, useCallback } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Cormorant+Garamond:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --silver-0: #f8f9fa;
    --silver-1: #e8eaed;
    --silver-2: #d0d3d8;
    --silver-3: #a8adb5;
    --silver-4: #72787f;
    --silver-5: #3a3e44;
    --silver-6: #1c1e21;
  }

  body {
    font-family: 'DM Mono', monospace;
    background: #111315;
    color: var(--silver-1);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .app {
    width: 390px;
    height: 780px;
    background: linear-gradient(160deg, #2a2d32 0%, #1c1e21 60%, #14161a 100%);
    border-radius: 28px;
    border: 1px solid rgba(200,210,220,0.13);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.04), 0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
  }

  .app::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    pointer-events: none;
  }

  .header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 22px 12px; flex-shrink: 0;
  }

  .logo { display: flex; align-items: center; gap: 10px; }

  .logo-icon {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, var(--silver-2), var(--silver-3));
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2);
  }

  .logo-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 19px; font-weight: 400; letter-spacing: 0.08em; color: var(--silver-2);
  }

  .header-tag { font-size: 9px; letter-spacing: 0.2em; color: var(--silver-4); text-transform: uppercase; }

  .search-wrap { padding: 0 18px 12px; flex-shrink: 0; }

  .search-box {
    display: flex; align-items: center;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(200,210,220,0.1);
    border-radius: 14px; padding: 0 14px; gap: 10px; transition: border-color 0.2s;
  }

  .search-box:focus-within { border-color: rgba(200,210,220,0.28); background: rgba(255,255,255,0.06); }
  .search-box svg { color: var(--silver-4); flex-shrink: 0; }

  .search-box input {
    background: none; border: none; outline: none;
    color: var(--silver-1); font-family: 'DM Mono', monospace;
    font-size: 13px; padding: 13px 0; width: 100%; letter-spacing: 0.02em;
  }

  .search-box input::placeholder { color: var(--silver-4); }

  .search-btn {
    background: linear-gradient(135deg, var(--silver-3), var(--silver-4));
    border: none; border-radius: 9px; padding: 7px 14px;
    color: var(--silver-6); font-family: 'DM Mono', monospace;
    font-size: 11px; letter-spacing: 0.08em; cursor: pointer;
    flex-shrink: 0; transition: opacity 0.2s; font-weight: 500;
  }

  .search-btn:hover { opacity: 0.8; }
  .search-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .results {
    flex: 1; overflow-y: auto; padding: 0 14px;
    scrollbar-width: thin; scrollbar-color: var(--silver-5) transparent;
  }

  .results::-webkit-scrollbar { width: 3px; }
  .results::-webkit-scrollbar-thumb { background: var(--silver-5); border-radius: 2px; }

  .section-label {
    font-size: 9px; letter-spacing: 0.25em; color: var(--silver-4);
    text-transform: uppercase; padding: 8px 4px 10px;
  }

  .track-item {
    display: flex; align-items: center; gap: 12px;
    padding: 9px 10px; border-radius: 12px; cursor: pointer;
    transition: background 0.15s; border: 1px solid transparent;
  }

  .track-item:hover { background: rgba(255,255,255,0.04); border-color: rgba(200,210,220,0.08); }
  .track-item.active { background: rgba(192,200,208,0.09); border-color: rgba(192,200,208,0.18); }

  .thumb { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex-shrink: 0; background: var(--silver-5); }

  .track-info { flex: 1; min-width: 0; }

  .track-title {
    font-size: 12px; color: var(--silver-1);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    letter-spacing: 0.01em; margin-bottom: 3px;
  }

  .track-channel {
    font-size: 10px; color: var(--silver-4);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: 0.03em;
  }

  .play-indicator {
    width: 22px; height: 22px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; color: var(--silver-3);
  }

  .empty-state { text-align: center; padding: 40px 24px; color: var(--silver-4); }
  .empty-state .big-icon { margin-bottom: 16px; opacity: 0.25; }
  .empty-state p { font-size: 12px; letter-spacing: 0.08em; line-height: 2; }

  .loading { display: flex; align-items: center; justify-content: center; padding: 40px; gap: 6px; }

  .dot { width: 5px; height: 5px; border-radius: 50%; background: var(--silver-4); animation: pulse 1.2s ease-in-out infinite; }
  .dot:nth-child(2) { animation-delay: 0.2s; }
  .dot:nth-child(3) { animation-delay: 0.4s; }

  @keyframes pulse {
    0%, 80%, 100% { transform: scale(0.7); opacity: 0.3; }
    40% { transform: scale(1); opacity: 1; }
  }

  /* NOW PLAYING PANEL */
  .now-playing-panel {
    flex-shrink: 0;
    margin: 0 14px 10px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(200,210,220,0.1);
    border-radius: 20px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .now-playing-row { display: flex; align-items: center; gap: 14px; }

  .now-thumb {
    width: 58px; height: 58px; border-radius: 12px; object-fit: cover;
    background: var(--silver-5); box-shadow: 0 4px 16px rgba(0,0,0,0.5);
    flex-shrink: 0; transition: border-radius 0.4s;
  }

  .now-thumb.spinning { animation: spin 8s linear infinite; border-radius: 50%; }

  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .now-info { flex: 1; min-width: 0; }

  .now-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px; font-weight: 400; color: var(--silver-1);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    letter-spacing: 0.02em; margin-bottom: 3px;
  }

  .now-channel {
    font-size: 10px; color: var(--silver-4); letter-spacing: 0.08em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  .now-status { font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; margin-top: 5px; }
  .now-status.playing { color: #8ab4c8; }
  .now-status.paused { color: var(--silver-5); }

  /* SEEK BAR */
  .seek-wrap { display: flex; flex-direction: column; gap: 7px; }

  .seek-bar-track {
    width: 100%; height: 5px; background: rgba(255,255,255,0.08);
    border-radius: 3px; cursor: pointer; position: relative;
    transition: height 0.15s;
  }

  .seek-bar-track:hover { height: 8px; }

  .seek-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--silver-4), var(--silver-2));
    border-radius: 3px; position: relative; pointer-events: none;
  }

  .seek-bar-fill::after {
    content: '';
    position: absolute; right: -5px; top: 50%; transform: translateY(-50%);
    width: 12px; height: 12px; background: var(--silver-1); border-radius: 50%;
    box-shadow: 0 0 8px rgba(255,255,255,0.3);
  }

  .time-row {
    display: flex; justify-content: space-between;
    font-size: 9px; color: var(--silver-4); letter-spacing: 0.1em;
  }

  /* CONTROLS */
  .controls { display: flex; align-items: center; justify-content: center; gap: 18px; }

  .ctrl-btn {
    background: none; border: none; cursor: pointer; color: var(--silver-3);
    display: flex; align-items: center; justify-content: center;
    transition: color 0.15s, transform 0.1s; padding: 6px; border-radius: 50%;
  }

  .ctrl-btn:hover { color: var(--silver-1); transform: scale(1.1); }
  .ctrl-btn:active { transform: scale(0.93); }
  .ctrl-btn:disabled { color: var(--silver-5); cursor: not-allowed; transform: none; }

  .ctrl-btn.play-pause {
    width: 56px; height: 56px;
    background: linear-gradient(135deg, var(--silver-2), var(--silver-3));
    color: var(--silver-6); border-radius: 50%;
    box-shadow: 0 4px 16px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.3);
    transition: transform 0.1s, box-shadow 0.15s;
  }

  .ctrl-btn.play-pause:hover {
    color: var(--silver-6); transform: scale(1.06);
    box-shadow: 0 6px 22px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.3);
  }

  .no-track-msg {
    flex-shrink: 0; text-align: center; padding: 24px;
    font-size: 11px; color: var(--silver-5); letter-spacing: 0.15em;
  }

  .yt-notice {
    flex-shrink: 0; text-align: center;
    font-size: 9px; color: var(--silver-5); letter-spacing: 0.1em; padding: 0 0 14px;
  }

  .error-msg { text-align: center; padding: 14px; font-size: 11px; color: #e88; letter-spacing: 0.05em; }

  #yt-player { display: none; }
`;

const HeadphonesIcon = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

const PlayIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg>
);

const PauseIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/>
  </svg>
);

const PrevIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="19,20 9,12 19,4"/>
    <rect x="5" y="4" width="3" height="16" rx="1"/>
  </svg>
);

const NextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5,4 15,12 5,20"/>
    <rect x="16" y="4" width="3" height="16" rx="1"/>
  </svg>
);

const PlayingBars = () => (
  <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 14 }}>
    {[0, 0.15, 0.3].map((d, i) => (
      <div key={i} style={{
        width: 3, background: '#a8adb5', borderRadius: 2,
        animation: `bar 0.7s ease-in-out ${d}s infinite alternate`, height: 14,
      }}/>
    ))}
  </div>
);

// ⚠️ Replace with your real YouTube API key
const API_KEY = "AIzaSyCVwl3-DZ1LGaodMx9g0GoWjdqOnUjcg3c";

export default function MusicApp() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const playerRef = useRef(null);
  const timerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const seekBarRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = STYLES + `@keyframes bar { from { height: 3px; } to { height: 14px; } }`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    if (window.YT && window.YT.Player) { ytReadyRef.current = true; return; }
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => { ytReadyRef.current = true; };
  }, []);

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      try {
        if (playerRef.current?.getCurrentTime) {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          setElapsed(cur);
          setDuration(dur);
          setProgress(dur > 0 ? (cur / dur) * 100 : 0);
        }
      } catch (_) {}
    }, 500);
  }, []);

  const stopTimer = useCallback(() => { clearInterval(timerRef.current); }, []);

  // Select track — loads it but does NOT autoplay
  const selectTrack = useCallback((track, idx) => {
    setCurrentTrack(track);
    setCurrentIndex(idx);
    setProgress(0); setElapsed(0); setDuration(0);
    setIsPlaying(false);
    stopTimer();

    const videoId = track.id.videoId;

    const initPlayer = () => {
      if (playerRef.current?.cueVideoById) {
        // just cue it — no autoplay
        playerRef.current.cueVideoById(videoId);
      } else {
        playerRef.current = new window.YT.Player("yt-player", {
          videoId,
          playerVars: { autoplay: 0, controls: 0 },
          events: {
            onStateChange: (e) => {
              const S = window.YT.PlayerState;
              if (e.data === S.PLAYING) { setIsPlaying(true); startTimer(); }
              if (e.data === S.PAUSED)  { setIsPlaying(false); stopTimer(); }
              if (e.data === S.ENDED)   { setIsPlaying(false); stopTimer(); setProgress(100); }
            }
          }
        });
      }
    };

    if (ytReadyRef.current) initPlayer();
    else window.onYouTubeIframeAPIReady = () => { ytReadyRef.current = true; initPlayer(); };
  }, [startTimer, stopTimer]);

  // Play / Pause — this is the ONLY way music starts
  const togglePlay = useCallback(() => {
    if (!playerRef.current) return;
    try {
      if (isPlaying) { playerRef.current.pauseVideo(); }
      else { playerRef.current.playVideo(); }
    } catch (_) {}
  }, [isPlaying]);

  const playPrev = () => { if (currentIndex > 0) selectTrack(results[currentIndex - 1], currentIndex - 1); };
  const playNext = () => { if (currentIndex < results.length - 1) selectTrack(results[currentIndex + 1], currentIndex + 1); };

  // Click anywhere on seek bar to jump to that position
  const handleSeek = (e) => {
    if (!playerRef.current || duration === 0) return;
    const bar = seekBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const seekTo = ratio * duration;
    try {
      playerRef.current.seekTo(seekTo, true);
      setElapsed(seekTo);
      setProgress(ratio * 100);
    } catch (_) {}
  };

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true); setError("");
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=12&q=${encodeURIComponent(query)}&key=${API_KEY}`
      );
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setResults(data.items || []);
      if (!data.items?.length) setError("No results found.");
    } catch {
      setError("Search failed — check your API key.");
    } finally { setLoading(false); }
  };

  const fmt = (s) => {
    if (!s || isNaN(s)) return "0:00";
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
  };

  return (
    <div className="app">
      <div id="yt-player"/>

      <div className="header">
        <div className="logo">
          <div className="logo-icon"><HeadphonesIcon size={17} style={{ color: "#3a3e44" }}/></div>
          <span className="logo-text">Argent</span>
        </div>
        <span className="header-tag">Music</span>
      </div>

      <div className="search-wrap">
        <div className="search-box">
          <SearchIcon/>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && search()}
            placeholder="search songs, artists..."
          />
          <button className="search-btn" onClick={search} disabled={loading}>
            {loading ? "..." : "search"}
          </button>
        </div>
      </div>

      <div className="results">
        {loading && <div className="loading"><div className="dot"/><div className="dot"/><div className="dot"/></div>}
        {error && <div className="error-msg">{error}</div>}
        {!loading && results.length === 0 && !error && (
          <div className="empty-state">
            <div className="big-icon"><HeadphonesIcon size={54}/></div>
            <p>Search for any song<br/>Bruno Mars · Ado · YOASOBI<br/>K-pop · anything</p>
          </div>
        )}
        {!loading && results.length > 0 && (
          <>
            <div className="section-label">Results — {results.length} tracks</div>
            {results.map((item, i) => (
              <div
                key={item.id.videoId}
                className={`track-item ${currentIndex === i ? "active" : ""}`}
                onClick={() => selectTrack(item, i)}
              >
                <img className="thumb" src={item.snippet.thumbnails.default.url} alt=""/>
                <div className="track-info">
                  <div className="track-title">{item.snippet.title}</div>
                  <div className="track-channel">{item.snippet.channelTitle}</div>
                </div>
                <div className="play-indicator">
                  {currentIndex === i && isPlaying
                    ? <PlayingBars/>
                    : <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg>
                  }
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* NOW PLAYING */}
      {currentTrack ? (
        <div className="now-playing-panel">
          <div className="now-playing-row">
            <img
              className={`now-thumb ${isPlaying ? "spinning" : ""}`}
              src={currentTrack.snippet.thumbnails.medium?.url || currentTrack.snippet.thumbnails.default.url}
              alt=""
            />
            <div className="now-info">
              <div className="now-title">{currentTrack.snippet.title}</div>
              <div className="now-channel">{currentTrack.snippet.channelTitle}</div>
              <div className={`now-status ${isPlaying ? "playing" : "paused"}`}>
                {isPlaying ? "▶ now playing" : "⏸ paused — press play"}
              </div>
            </div>
          </div>

          {/* CLICKABLE SEEK BAR */}
          <div className="seek-wrap">
            <div className="seek-bar-track" ref={seekBarRef} onClick={handleSeek} title="Click to seek">
              <div className="seek-bar-fill" style={{ width: `${progress}%` }}/>
            </div>
            <div className="time-row">
              <span>{fmt(elapsed)}</span>
              <span>{duration > 0 ? fmt(duration) : "--:--"}</span>
            </div>
          </div>

          <div className="controls">
            <button className="ctrl-btn" onClick={playPrev} disabled={currentIndex <= 0} title="Previous"><PrevIcon/></button>
            <button className="ctrl-btn play-pause" onClick={togglePlay} title={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? <PauseIcon/> : <PlayIcon/>}
            </button>
            <button className="ctrl-btn" onClick={playNext} disabled={currentIndex >= results.length - 1} title="Next"><NextIcon/></button>
          </div>
        </div>
      ) : (
        <div className="no-track-msg">— select a track to begin —</div>
      )}

      <div className="yt-notice">powered by youtube · argent music player</div>
    </div>
  );
}