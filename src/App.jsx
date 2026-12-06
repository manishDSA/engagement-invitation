import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Clock, MapPin, Music2, Music, Heart, Palette, Sparkles,
  ChevronDown, Camera
} from "lucide-react";

const DEFAULT_THEME_COLOR = "#d8b574";

// ✨ PERSONALIZE THESE DETAILS BEFORE PUBLISHING
const EVENT = {
  groom: "Lokendra",
  bride: "Ayushi",
  date: "2026-12-14T19:00:00", // YYYY-MM-DDTHH:mm:ss (local time)
  displayDate: "14 December 2026",
  time: "1:00 PM",
  venue: "Wingston A Treehouse Hotel",
  address: "Mathura, India",
  message: "With the blessings of our families, we invite you to join us as we celebrate the beginning of a beautiful journey."
};

function getThemeVariables(color) {
  if (color.toLowerCase() === DEFAULT_THEME_COLOR) return {};

  const [red, green, blue] = color.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16) / 255);
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;
  const difference = max - min;
  let hue = 0;
  let saturation = 0;

  if (difference !== 0) {
    saturation = difference / (1 - Math.abs(2 * lightness - 1));
    if (max === red) hue = ((green - blue) / difference) % 6;
    else if (max === green) hue = (blue - red) / difference + 2;
    else hue = (red - green) / difference + 4;
  }

  hue = (hue * 60 + 360) % 360;
  const paletteSaturation = Math.min(saturation * 100, 70);
  const accentSaturation = Math.min(saturation * 100, 85);
  const accentLightness = Math.max(55, Math.min(lightness * 100, 74));
  const hsl = (l, s = paletteSaturation) => `hsl(${Math.round(hue)} ${Math.round(s)}% ${l}%)`;

  return {
    "--gold": hsl(accentLightness, accentSaturation),
    "--gold-light": hsl(85, Math.max(0, accentSaturation - 8)),
    "--petal-light": hsl(88, Math.max(0, accentSaturation - 12)),
    "--petal-dark": hsl(68, accentSaturation),
    "--maroon": hsl(12),
    "--middle": hsl(9),
    "--wine": hsl(20),
    "--deep": hsl(6),
    "--line": `hsla(${Math.round(hue)}, ${Math.round(paletteSaturation)}%, 68%, .42)`
  };
}

// Add a music file at public/music.mp3 to enable the music toggle.
const MUSIC_PATH = `${import.meta.env.BASE_URL}music.mp3`;
const BACKGROUND_IMAGE_PATH = `${import.meta.env.BASE_URL}images/background_image.jpeg`;

const galleryImages = [
  `${import.meta.env.BASE_URL}images/engagement-1.jpg`,
  BACKGROUND_IMAGE_PATH
];

function Petals() {
  const petals = useMemo(
    () => Array.from({ length: 26 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${9 + Math.random() * 12}s`,
      size: `${9 + Math.random() * 12}px`,
      drift: `${-80 + Math.random() * 160}px`,
      opacity: 0.4 + Math.random() * 0.5
    })),
    []
  );

  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="petal"
          key={petal.id}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            "--petal-size": petal.size,
            "--petal-drift": petal.drift,
            opacity: petal.opacity
          }}
        />
      ))}
    </div>
  );
}

const fireworkBursts = [
  { left: "24%", top: "23%", delay: "0s" },
  { left: "76%", top: "20%", delay: "0.2s" },
  { left: "50%", top: "34%", delay: "0.4s" }
];

function Fireworks({ active }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2100);
    return () => clearTimeout(timer);
  }, [active]);

  if (!visible) return null;

  return (
    <div className="fireworks-layer" aria-hidden="true">
      {fireworkBursts.map((burst, burstIndex) => (
        <div
          className="firework-burst"
          key={burst.left}
          style={{ left: burst.left, top: burst.top }}
        >
          {Array.from({ length: 14 }, (_, index) => (
            <span
              className="firework-spark"
              key={index}
              style={{
                "--spark-angle": `${(360 / 14) * index}deg`,
                "--spark-distance": `${42 + (index % 3) * 9}px`,
                "--spark-color": index % 3 === burstIndex ? "var(--gold-light)" : "var(--gold)",
                animationDelay: burst.delay
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function CursorSparkles() {
  const [sparkles, setSparkles] = useState([]);
  const nextId = useRef(0);
  const lastSparkleAt = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastSparkleAt.current < 55) return;
      lastSparkleAt.current = now;

      const sparkle = {
        id: nextId.current++,
        x: event.clientX,
        y: event.clientY
      };
      setSparkles((current) => [...current.slice(-11), sparkle]);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="cursor-sparkle-layer" aria-hidden="true">
      {sparkles.map((sparkle) => (
        <span
          className="cursor-sparkle"
          key={sparkle.id}
          style={{ left: sparkle.x, top: sparkle.y }}
          onAnimationEnd={() => setSparkles((current) => current.filter((item) => item.id !== sparkle.id))}
        >
          ✧
        </span>
      ))}
    </div>
  );
}

function Countdown({ targetDate }) {
  const [remaining, setRemaining] = useState(() => calculateTime(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setRemaining(calculateTime(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    ["Days", remaining.days],
    ["Hours", remaining.hours],
    ["Minutes", remaining.minutes],
    ["Seconds", remaining.seconds]
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-number">{String(value).padStart(2, "0")}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function calculateTime(targetDate) {
  const difference = Math.max(0, new Date(targetDate).getTime() - Date.now());
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

function Envelope({ onOpen }) {
  return (
    <motion.button
      className="envelope-button"
      type="button"
      onClick={onOpen}
      aria-label="Open your engagement invitation"
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="envelope">
        <div className="envelope-back" />
        <div className="envelope-letter">
          <span className="letter-mini">YOU'RE INVITED</span>
          <span className="letter-heart">♡</span>
        </div>
        <div className="envelope-flap" />
        <div className="envelope-front" />
        <div className="wax-seal">♡</div>
      </div>
      <span className="open-hint">Tap to open invitation</span>
      <span className="tap-pulse"><Heart size={13} fill="currentColor" /> Open</span>
    </motion.button>
  );
}

function MusicToggle({ playing, musicError, onToggle }) {
  return (
    <button className="music-toggle" onClick={onToggle} type="button" aria-label="Toggle background music">
      {playing ? <Music size={17} /> : <Music2 size={17} />}
      <span>{playing ? "Music on" : musicError ? "Tap to retry" : "Music off"}</span>
    </button>
  );
}

function ThemePicker({ theme, color, onThemeChange, onColorChange }) {
  const [open, setOpen] = useState(false);
  const presets = [
    { id: "default", label: "Classic", color: DEFAULT_THEME_COLOR },
    { id: "transparent", label: "Transparent", color: "transparent" },
    { id: "pink", label: "Pink", color: "#df8fac" },
    { id: "cream", label: "Cream", color: "#d8bf93" }
  ];

  const selectPreset = (id) => {
    onThemeChange(id);
    if (id === "default") onColorChange(DEFAULT_THEME_COLOR);
    setOpen(false);
  };

  return (
    <div className="theme-control">
      <button
        className="theme-picker-button"
        type="button"
        aria-label="Choose invitation theme"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Palette size={16} />
        <span>Theme</span>
      </button>
      {open && (
        <div className="theme-menu" role="group" aria-label="Invitation themes">
          {presets.map((preset) => (
            <button
              className="theme-option"
              type="button"
              key={preset.id}
              aria-pressed={theme === preset.id}
              onClick={() => selectPreset(preset.id)}
            >
              <span
                className={`theme-swatch${preset.id === "transparent" ? " theme-swatch-transparent" : ""}`}
                style={preset.id === "transparent" ? undefined : { backgroundColor: preset.color }}
              />
              {preset.label}
            </button>
          ))}
          <label className="theme-option theme-custom-option">
            <span className="theme-swatch" style={{ backgroundColor: color }} />
            Custom color
            <input
              type="color"
              aria-label="Choose custom theme color"
              value={color}
              onChange={(event) => {
                onColorChange(event.target.value);
                onThemeChange("custom");
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [detailsCelebrating, setDetailsCelebrating] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [theme, setTheme] = useState("default");
  const [themeColor, setThemeColor] = useState(DEFAULT_THEME_COLOR);
  const themeVariables = useMemo(
    () => theme === "custom" ? getThemeVariables(themeColor) : undefined,
    [theme, themeColor]
  );
  const [audio] = useState(() => {
    if (typeof window === "undefined") return null;
    const element = new Audio(MUSIC_PATH);
    element.loop = true;
    element.volume = 0.45;
    element.preload = "auto";
    return element;
  });

  useEffect(() => () => audio?.pause(), [audio]);

  useEffect(() => {
    if (!detailsCelebrating) return undefined;
    const timer = window.setTimeout(() => setDetailsCelebrating(false), 1900);
    return () => window.clearTimeout(timer);
  }, [detailsCelebrating]);

  useEffect(() => {
    const transparent = theme === "transparent";
    document.documentElement.classList.toggle("transparent-theme", transparent);
    document.body.classList.toggle("transparent-theme", transparent);
    return () => {
      document.documentElement.classList.remove("transparent-theme");
      document.body.classList.remove("transparent-theme");
    };
  }, [theme]);

  const playMusic = async () => {
    if (!audio) return;
    try {
      await audio.play();
      setMusicPlaying(true);
      setMusicError(false);
    } catch {
      setMusicPlaying(false);
      setMusicError(true);
    }
  };

  const toggleMusic = () => {
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      setMusicError(false);
      return;
    }
    void playMusic();
  };

  const openInvitation = () => {
    setOpened(true);
    setCelebrationCount((count) => count + 1);
    void playMusic();
  };

  const celebrate = () => {
    setCelebrationCount((count) => count + 1);
    setDetailsCelebrating(false);
    window.requestAnimationFrame(() => setDetailsCelebrating(true));
  };

  return (
    <main className="app" data-theme={theme} style={themeVariables}>
      <div className="ambient-glow" aria-hidden="true" />
      <Petals />
      <Fireworks active={celebrationCount} />
      <CursorSparkles />
      <MusicToggle playing={musicPlaying} musicError={musicError} onToggle={toggleMusic} />
      <ThemePicker
        theme={theme}
        color={themeColor}
        onThemeChange={setTheme}
        onColorChange={setThemeColor}
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            className="opening-screen"
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.65 }}
          >
            <div
              className="opening-frame"
              style={{ "--opening-background-image": `url("${BACKGROUND_IMAGE_PATH}")` }}
            >
              <div className="corner corner-tl" />
              <div className="corner corner-tr" />
              <div className="corner corner-bl" />
              <div className="corner corner-br" />
              <span className="opening-top">WITH LOVE & BLESSINGS</span>
              <div className="opening-flower">✺</div>
              <h1>A Celebration<br />of Love</h1>
              <p>Two hearts. One beautiful beginning.</p>
              <Envelope onOpen={openInvitation} />
              <span className="opening-bottom">A SPECIAL INVITATION FOR YOU</span>
            </div>
          </motion.section>
        ) : (
          <motion.div
            className="invitation-content"
            key="invitation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <header className="hero section" id="home">
              <div className="hero-frame">
                <span className="eyebrow">॥ शुभ अवसर ॥</span>
                <div className="hero-flower">❋</div>
                <p className="invite-line">Together with our families</p>
                <h1 className="couple-names">
                  {EVENT.groom}
                  <span className="name-ampersand">&</span>
                  {EVENT.bride}
                </h1>
                <p className="hero-message">{EVENT.message}</p>
                <div className="hero-divider"><span>❦</span></div>
                <p className="event-label">ENGAGEMENT CEREMONY</p>
                <h2 className="hero-date">{EVENT.displayDate}</h2>
                <p className="hero-time">{EVENT.time}</p>
                <a className="gold-button hero-button" href="#details" onClick={celebrate}>Celebrate with us <ChevronDown size={16} /></a>
                <div className="hero-bottom-flower">✺</div>
              </div>
            </header>

            <section className="countdown-section section">
              <div className="section-heading">
                <span className="eyebrow">THE BIG DAY IS ALMOST HERE</span>
                <h2>Counting the moments</h2>
                <span className="ornament">❦</span>
              </div>
              <Countdown targetDate={EVENT.date} />
            </section>

            <section
              className={`details-section section${detailsCelebrating ? " celebrating" : ""}`}
              id="details"
            >
              <div className="section-heading">
                <span className="eyebrow">SAVE THE DATE</span>
                <h2>Join our celebration</h2>
                <span className="ornament">❦</span>
              </div>
              <div className="details-grid">
                <article className="detail-card">
                  <CalendarDays />
                  <h3>The Date</h3>
                  <p>{EVENT.displayDate}</p>
                </article>
                <article className="detail-card">
                  <Clock />
                  <h3>The Time</h3>
                  <p>{EVENT.time}</p>
                </article>
                <article className="detail-card">
                  <MapPin />
                  <h3>The Venue</h3>
                  <p>{EVENT.venue}</p>
                  <small>{EVENT.address}</small>
                </article>
              </div>
              <a
                className="outline-button"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(EVENT.venue + " " + EVENT.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} /> Get directions
              </a>
            </section>

            <section className="gallery-section section">
              <div className="section-heading">
                <span className="eyebrow">LOVE IN EVERY FRAME</span>
                <h2>Moments to remember</h2>
                <span className="ornament"><Camera size={18} /></span>
              </div>
              <div className="gallery-grid">
                {galleryImages.map((src, index) => (
                  <div className={`gallery-item gallery-item-${index + 1}`} key={src}>
                    <img src={src} alt={`Engagement celebration photo ${index + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </section>

            <footer className="footer">
              <span className="footer-flower">✺</span>
              <p>With love, from our families to yours</p>
              <h2>{EVENT.groom} <span>♡</span> {EVENT.bride}</h2>
              <p className="footer-thanks">Thank you for being part of our happiness.</p>
              <span className="eyebrow">MADE WITH LOVE</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
