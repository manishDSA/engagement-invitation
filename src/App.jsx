import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Clock, MapPin, Music2, Music, Heart, Sparkles,
  ChevronDown, Send, Camera
} from "lucide-react";

// ✨ PERSONALIZE THESE DETAILS BEFORE PUBLISHING
const EVENT = {
  groom: "Lokendra Solanki",
  bride: "Ayushi Sharma",
  date: "2026-12-14T19:00:00", // YYYY-MM-DDTHH:mm:ss (local time)
  displayDate: "14 December 2026",
  time: "7:00 PM onwards",
  venue: "The Royal Celebration Hall",
  address: "Your City, India",
  message: "With the blessings of our families, we invite you to join us as we celebrate the beginning of a beautiful journey."
};

// Add a music file at public/music.mp3 to enable the music toggle.
const MUSIC_PATH = `${import.meta.env.BASE_URL}music.mp3`;
const RSVP_ENDPOINT = "https://formsubmit.co/ajax/solankimanish76330@gmail.com";

const galleryImages = [
  `${import.meta.env.BASE_URL}images/engagement-1.jpg`,
  `${import.meta.env.BASE_URL}images/engagement-2.jpg`,
  `${import.meta.env.BASE_URL}images/engagement-3.jpg`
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
                "--spark-color": index % 3 === burstIndex ? "var(--gold-light)" : "#f2a4a8",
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

function RSVP() {
  const [form, setForm] = useState({ name: "", guests: "1", attending: "yes", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(RSVP_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: "New engagement RSVP",
          _url: window.location.href,
          name: form.name.trim(),
          attending: form.attending === "yes" ? "Joyfully accept" : "Sorry, can't make it",
          guests: form.guests,
          message: form.message.trim() || "(No message provided)"
        })
      });
      const result = await response.json();

      if (!response.ok || (result.success !== "true" && result.success !== true)) {
        throw new Error(result.message || "The RSVP could not be sent. Please try again.");
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not send your RSVP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rsvp-section section" id="rsvp">
      <div className="section-heading">
        <span className="eyebrow">KINDLY RESPOND</span>
        <h2>Will you join us?</h2>
        <span className="ornament">❦</span>
        <p>We would love to celebrate this special day with you.</p>
      </div>
      {submitted ? (
        <div className="rsvp-success">
          <Heart fill="currentColor" />
          <h3>Thank you, {form.name}!</h3>
          <p>Your RSVP was submitted. If this is the first submission, check solankimanish76330@gmail.com for FormSubmit's one-time activation email and verify it to start receiving responses.</p>
          <button className="outline-button" onClick={() => setSubmitted(false)}>Edit response</button>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" />
          </label>
          <label>
            Will you attend?
            <select value={form.attending} onChange={(e) => setForm({ ...form, attending: e.target.value })}>
              <option value="yes">Joyfully accept</option>
              <option value="no">Sorry, can't make it</option>
            </select>
          </label>
          <label>
            Number of guests
            <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>
              {[1, 2, 3, 4, 5, 6].map((n) => <option value={n} key={n}>{n}</option>)}
            </select>
          </label>
          <label>
            A message for the couple (optional)
            <textarea rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your wishes..." />
          </label>
          {submitError && <p className="rsvp-error" role="alert">{submitError}</p>}
          <button className="gold-button" type="submit" disabled={isSubmitting}>
            <Send size={16} /> {isSubmitting ? "Sending..." : "Send RSVP"}
          </button>
        </form>
      )}
    </section>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [audio] = useState(() => {
    if (typeof window === "undefined") return null;
    const element = new Audio(MUSIC_PATH);
    element.loop = true;
    element.volume = 0.45;
    element.preload = "auto";
    return element;
  });

  useEffect(() => () => audio?.pause(), [audio]);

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
    void playMusic();
  };

  return (
    <main className="app">
      <div className="ambient-glow" aria-hidden="true" />
      <Petals />
      <Fireworks active={opened} />
      <CursorSparkles />
      <MusicToggle playing={musicPlaying} musicError={musicError} onToggle={toggleMusic} />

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
            <div className="opening-frame">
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
                <a className="gold-button hero-button" href="#details">Celebrate with us <ChevronDown size={16} /></a>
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

            <section className="details-section section" id="details">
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
                  <motion.div className={`gallery-item gallery-item-${index + 1}`} key={src} whileHover={{ scale: 1.025 }}>
                    <img src={src} alt={`Engagement celebration inspiration ${index + 1}`} loading="lazy" />
                  </motion.div>
                ))}
              </div>
              <p className="gallery-note">Replace these sample photos with your own beautiful memories.</p>
            </section>

            <RSVP />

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
