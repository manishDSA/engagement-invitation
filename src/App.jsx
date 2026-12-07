import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Clock, MapPin, Music2, Music, Heart, Palette, Sparkles,
  ChevronDown, Camera, Languages
} from "lucide-react";

const DEFAULT_THEME_COLOR = "#d8b574";

const TRANSLATIONS = {
  en: {
    documentTitle: "Engagement Invitation | A Beautiful Beginning",
    groom: "Lokendra",
    bride: "Ayushi",
    displayDate: "14 December 2026",
    displayTime: "12:00 PM",
    address: "Mathura, India",
    message: "With the blessings of our families, we invite you to join us as we celebrate the beginning of a beautiful journey.",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    openInvitation: "Open your engagement invitation",
    youreInvited: "YOU'RE INVITED",
    tapToOpen: "Tap to open invitation",
    open: "Open",
    toggleMusic: "Toggle background music",
    musicOn: "Music on",
    musicOff: "Music off",
    tapToRetry: "Tap to retry",
    chooseTheme: "Choose invitation theme",
    themes: "Invitation themes",
    theme: "Theme",
    classic: "Classic",
    glass: "Glass",
    transparent: "Transparent",
    pink: "Pink",
    cream: "Cream",
    customColor: "Custom color",
    chooseColor: "Choose custom theme color",
    chooseLanguage: "Choose language",
    language: "Language",
    engagementInvitation: "ENGAGEMENT INVITATION",
    celebrationOfLove: <>A Celebration<br />of Love</>,
    twoHearts: "Two hearts. One beautiful beginning.",
    specialInvitation: "A SPECIAL INVITATION FOR YOU",
    togetherWithFamilies: "Together with our families",
    engagementCeremony: "ENGAGEMENT CEREMONY",
    celebrateWithUs: "Celebrate with us",
    bigDay: "THE BIG DAY IS ALMOST HERE",
    countingMoments: "Counting the moments",
    saveDate: "SAVE THE DATE",
    joinCelebration: "Join our celebration",
    date: "The Date",
    time: "The Time",
    venue: "The Venue",
    directions: "Get directions",
    loveInEveryFrame: "LOVE IN EVERY FRAME",
    momentsToRemember: "Moments to remember",
    photoAlt: "Engagement celebration photo",
    fromFamilies: "With love, from our families to yours",
    thankYou: "Thank you for being part of our happiness.",
    madeWithLove: "MADE WITH LOVE"
  },
  hi: {
    documentTitle: "सगाई का निमंत्रण | एक खूबसूरत शुरुआत",
    groom: "लोकेन्द्र",
    bride: "आयुषी",
    displayDate: "१४ दिसंबर २०२६",
    displayTime: "दोपहर १:०० बजे",
    address: "मथुरा, भारत",
    message: "अपने परिवारों के आशीर्वाद से, हम आपको अपनी खूबसूरत नई यात्रा की शुरुआत के जश्न में शामिल होने के लिए आमंत्रित करते हैं।",
    days: "दिन",
    hours: "घंटे",
    minutes: "मिनट",
    seconds: "सेकंड",
    openInvitation: "सगाई का निमंत्रण खोलें",
    youreInvited: "आप आमंत्रित हैं",
    tapToOpen: "निमंत्रण खोलने के लिए टैप करें",
    open: "खोलें",
    toggleMusic: "पृष्ठभूमि संगीत चालू या बंद करें",
    musicOn: "संगीत चालू",
    musicOff: "संगीत बंद",
    tapToRetry: "फिर से चलाने के लिए टैप करें",
    chooseTheme: "निमंत्रण की थीम चुनें",
    themes: "निमंत्रण की थीम",
    theme: "थीम",
    classic: "क्लासिक",
    glass: "ग्लास",
    transparent: "पारदर्शी",
    pink: "गुलाबी",
    cream: "क्रीम",
    customColor: "अपना रंग चुनें",
    chooseColor: "थीम का मनचाहा रंग चुनें",
    chooseLanguage: "भाषा चुनें",
    language: "भाषा",
    engagementInvitation: "सगाई का निमंत्रण",
    celebrationOfLove: <>प्रेम का<br />उत्सव</>,
    twoHearts: "दो दिल। एक खूबसूरत शुरुआत।",
    specialInvitation: "आपके लिए एक खास निमंत्रण",
    togetherWithFamilies: "अपने परिवारों के साथ",
    engagementCeremony: "सगाई समारोह",
    celebrateWithUs: "हमारे साथ जश्न मनाएँ",
    bigDay: "शुभ दिन आने वाला है",
    countingMoments: "खास पलों की उलटी गिनती",
    saveDate: "तारीख याद रखें",
    joinCelebration: "हमारे जश्न में शामिल हों",
    date: "तारीख",
    time: "समय",
    venue: "स्थान",
    directions: "रास्ता देखें",
    loveInEveryFrame: "हर तस्वीर में प्यार",
    momentsToRemember: "यादगार पल",
    photoAlt: "सगाई समारोह की तस्वीर",
    fromFamilies: "हमारे परिवारों की ओर से आपको ढेर सारा प्यार",
    thankYou: "हमारी खुशियों का हिस्सा बनने के लिए धन्यवाद।",
    madeWithLove: "प्यार से बनाया गया"
  }
};

// ✨ PERSONALIZE THESE DETAILS BEFORE PUBLISHING
const EVENT = {
  date: "2026-12-14T19:00:00", // YYYY-MM-DDTHH:mm:ss (local time)
  venue: "Wingston A Treehouse Hotel",
  address: "Mathura, India"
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

function Countdown({ targetDate, labels }) {
  const [remaining, setRemaining] = useState(() => calculateTime(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setRemaining(calculateTime(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    ["days", remaining.days],
    ["hours", remaining.hours],
    ["minutes", remaining.minutes],
    ["seconds", remaining.seconds]
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-number">{String(value).padStart(2, "0")}</span>
          <span className="countdown-label">{labels[label]}</span>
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

function Envelope({ onOpen, labels }) {
  return (
    <motion.button
      className="envelope-button"
      type="button"
      onClick={onOpen}
      aria-label={labels.openInvitation}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="envelope">
        <div className="envelope-back" />
        <div className="envelope-letter">
          <span className="letter-mini">{labels.youreInvited}</span>
          <span className="letter-heart">♡</span>
        </div>
        <div className="envelope-flap" />
        <div className="envelope-front" />
        <div className="wax-seal">♡</div>
      </div>
      <span className="open-hint">{labels.tapToOpen}</span>
      <span className="tap-pulse"><Heart size={13} fill="currentColor" /> {labels.open}</span>
    </motion.button>
  );
}

function MusicToggle({ playing, musicError, onToggle, labels }) {
  return (
    <button className="music-toggle" onClick={onToggle} type="button" aria-label={labels.toggleMusic}>
      {playing ? <Music size={17} /> : <Music2 size={17} />}
      <span>{playing ? labels.musicOn : musicError ? labels.tapToRetry : labels.musicOff}</span>
    </button>
  );
}

function ThemePicker({ theme, color, onThemeChange, onColorChange, labels }) {
  const [open, setOpen] = useState(false);
  const presets = [
    { id: "default", label: labels.classic, color: DEFAULT_THEME_COLOR },
    { id: "glass", label: labels.glass, color: "rgba(255, 244, 228, .42)" },
    { id: "transparent", label: labels.transparent, color: "transparent" },
    { id: "pink", label: labels.pink, color: "#df8fac" },
    { id: "cream", label: labels.cream, color: "#d8bf93" }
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
        aria-label={labels.chooseTheme}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Palette size={16} />
        <span>{labels.theme}</span>
      </button>
      {open && (
        <div className="theme-menu" role="group" aria-label={labels.themes}>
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
            {labels.customColor}
            <input
              type="color"
              aria-label={labels.chooseColor}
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

function LanguagePicker({ language, onLanguageChange, labels }) {
  const [open, setOpen] = useState(false);
  const languages = [
    { id: "en", label: "English", code: "EN" },
    { id: "hi", label: "हिन्दी", code: "हि" }
  ];

  return (
    <div className="language-control">
      <button
        className="theme-picker-button language-picker-button"
        type="button"
        aria-label={labels.chooseLanguage}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages size={16} />
        <span className="language-name">{labels.language}</span>
        <span className="language-current">{language === "en" ? "EN" : "हि"}</span>
      </button>
      {open && (
        <div className="theme-menu language-menu" role="group" aria-label={labels.chooseLanguage}>
          {languages.map((option) => (
            <button
              className="theme-option"
              type="button"
              key={option.id}
              aria-pressed={language === option.id}
              onClick={() => {
                onLanguageChange(option.id);
                setOpen(false);
              }}
            >
              <span className="language-option-code" aria-hidden="true">{option.code}</span>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [detailsCelebrating, setDetailsCelebrating] = useState(false);
  const [language, setLanguage] = useState("en");
  const copy = TRANSLATIONS[language];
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
    document.documentElement.lang = language;
    document.title = copy.documentTitle;
  }, [language]);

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
    <main className="app" data-theme={theme} lang={language} style={themeVariables}>
      <div className="ambient-glow" aria-hidden="true" />
      <Petals />
      <Fireworks active={celebrationCount} />
      <CursorSparkles />
      <div className="top-controls">
        <LanguagePicker language={language} onLanguageChange={setLanguage} labels={copy} />
        <ThemePicker
          theme={theme}
          color={themeColor}
          onThemeChange={setTheme}
          onColorChange={setThemeColor}
          labels={copy}
        />
        <MusicToggle playing={musicPlaying} musicError={musicError} onToggle={toggleMusic} labels={copy} />
      </div>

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
              <span className="opening-top">{copy.engagementInvitation}</span>
              <div className="opening-flower">✺</div>
              <h1>{copy.celebrationOfLove}</h1>
              <p>{copy.twoHearts}</p>
              <Envelope onOpen={openInvitation} labels={copy} />
              <span className="opening-bottom">{copy.specialInvitation}</span>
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
                <p className="invite-line">{copy.togetherWithFamilies}</p>
                <h1 className="couple-names">
                  {copy.bride}
                  <span className="name-ampersand">&</span>
                  {copy.groom}
                </h1>
                <p className="hero-message">{copy.message}</p>
                <div className="hero-divider"><span>❦</span></div>
                <p className="event-label">{copy.engagementCeremony}</p>
                <h2 className="hero-date">{copy.displayDate}</h2>
                <p className="hero-time">{copy.displayTime}</p>
                <a className="gold-button hero-button" href="#details" onClick={celebrate}>{copy.celebrateWithUs} <ChevronDown size={16} /></a>
                <div className="hero-bottom-flower">✺</div>
              </div>
            </header>

            <section className="countdown-section section">
              <div className="section-heading">
                <span className="eyebrow">{copy.bigDay}</span>
                <h2>{copy.countingMoments}</h2>
                <span className="ornament">❦</span>
              </div>
              <Countdown targetDate={EVENT.date} labels={copy} />
            </section>

            <section
              className={`details-section section${detailsCelebrating ? " celebrating" : ""}`}
              id="details"
            >
              <div className="section-heading">
                <span className="eyebrow">{copy.saveDate}</span>
                <h2>{copy.joinCelebration}</h2>
                <span className="ornament">❦</span>
              </div>
              <div className="details-grid">
                <article className="detail-card">
                  <CalendarDays />
                  <h3>{copy.date}</h3>
                  <p>{copy.displayDate}</p>
                </article>
                <article className="detail-card">
                  <Clock />
                  <h3>{copy.time}</h3>
                  <p>{copy.displayTime}</p>
                </article>
                <article className="detail-card">
                  <MapPin />
                  <h3>{copy.venue}</h3>
                  <p>{EVENT.venue}</p>
                  <small>{copy.address}</small>
                </article>
              </div>
              <a
                className="gold-button directions-button"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(EVENT.venue + " " + EVENT.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} /> {copy.directions}
              </a>
            </section>

            <section className="gallery-section section">
              <div className="section-heading">
                <span className="eyebrow">{copy.loveInEveryFrame}</span>
                <h2>{copy.momentsToRemember}</h2>
                <span className="ornament"><Camera size={18} /></span>
              </div>
              <div className="gallery-grid">
                {galleryImages.map((src, index) => (
                  <div className={`gallery-item gallery-item-${index + 1}`} key={src}>
                    <img src={src} alt={`${copy.photoAlt} ${index + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </section>

            <footer className="footer">
              <span className="footer-flower">✺</span>
              <p>{copy.fromFamilies}</p>
              <h2>{copy.bride} <span>♡</span> {copy.groom}</h2>
              <p className="footer-thanks">{copy.thankYou}</p>
              <span className="eyebrow">{copy.madeWithLove}</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
