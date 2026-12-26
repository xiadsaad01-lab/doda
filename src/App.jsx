import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft, ArrowRight, AudioLines, Check, Cloud, Gift, Heart,
  Headphones, Moon, Music2, Pause, Play, Sparkles, Star
} from "lucide-react";

const compliments = [
  "You deserve a softer day.",
  "You are allowed to pause and breathe.",
  "Your feelings deserve a little kindness.",
  "There is no rush to feel okay.",
  "You make ordinary moments feel special.",
  "You are more loved than you know.",
  "Even your quiet days matter.",
  "You deserve the same care you give others."
];

const clouds = [
  "Overthinking", "A long day", "Too much pressure", "Little worries",
  "Low energy", "Self-doubt", "The blues", "Unkind thoughts"
];

const keepsakes = [
  {
    number: "01",
    eyebrow: "A whisper for Nada 🤍",
    title: "Take your time, moon 🌙",
    text: "Take all the space you need—nothing is worth breaking your calm 🤍. Quiet moments suit you, and your time is yours until your spirit feels light again ✨."
  },
  {
    number: "02",
    eyebrow: "Admiring Nada ❤️",
    title: "Captivating presence ✨",
    text: "Your beauty isn't just a look—it's a presence that steals the eye from the very first second 💕. Your features, your gaze, and the softness in you make any heavy day step aside the moment you smile 🤍."
  },
  {
    number: "03",
    eyebrow: "Nada as she is 🌹",
    title: "Unforgettable details 💫",
    text: "There's a gentleness in you that leaves words behind, and a grace that reads like poetry ❤️. Even on faded days, a quiet light stays in you with no equal 🤍."
  }
];

const finalLetter = `❤️❤️My DODA❤️❤️,\n\nYeah, life can be a bit annoying and flip its mood sometimes, but honestly? Nothing in this universe stands a chance once your smile comes out❤️❤️. You don't have to be a superhero all the time or hide when you're drained❤️❤️—take your time being upset for a bit.❤️. Just don't drag it out, because a good mood suits you way better❤️❤️.\n\nAlways remember you're a total sweetheart❤️❤️, and just your presence alone makes any place calmer and prettier❤️❤️, even if you don't feel at your best. You're loved, you matter❤️❤️, and there are still hangouts, ear-to-ear laughs, and things that make the heart happy waiting for you.. and I'm right there with you every step of the way❤️❤️.\n\nStay bright and cheerful, Doda—what's coming is so much better. So don't let anything bother you, because your smile is worth the whole world ✨✨✨\n❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️`;

function celebrate() {
  confetti({
    particleCount: 52,
    spread: 62,
    startVelocity: 25,
    origin: { y: 0.72 },
    colors: ["#f3c9a7", "#e8a7b4", "#fff0d7", "#d7c7ea"]
  });
}

function Progress({ step }) {
  return (
    <div className="progress" aria-label={`Step ${step} of 4`}>
      {[1, 2, 3, 4].map((number) => (
        <span key={number} className={number <= step ? "progress-segment is-active" : "progress-segment"} />
      ))}
    </div>
  );
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-label="Made for DODA">
      <span className="brand-heart"><Heart size={13} fill="currentColor" /></span>
      <span>DODA</span>
    </div>
  );
}

function Header({ step, onBack, musicOn, musicError, onToggleMusic }) {
  return (
    <header className="site-header">
      <div className="header-left">
        {step > 1 ? (
          <button className="back-button" onClick={onBack} aria-label="Go back">
            <ArrowLeft size={16} /><span>Back</span>
          </button>
        ) : <BrandMark />}
      </div>
      <Progress step={step} />
      <button className={`music-button ${musicOn ? "is-playing" : ""}`} onClick={onToggleMusic} aria-label={musicOn ? "Pause piano music" : "Play piano music"} title={musicError || undefined}>
        {musicOn ? <Pause size={15} /> : <Play size={15} />}
        <span>{musicOn ? "Pause piano" : musicError ? "Try piano again" : "Play piano"}</span>
        {musicOn && <span className="sound-bars"><i /><i /><i /><i /></span>}
      </button>
    </header>
  );
}

function AmbientHearts() {
  return (
    <div className="ambient-hearts" aria-hidden="true">
      <span className="ambient-heart ambient-heart-one"><Heart fill="currentColor" /><b>DODA</b></span>
      <span className="ambient-heart ambient-heart-two"><Heart fill="currentColor" /><b>DODA</b></span>
    </div>
  );
}

function Typewriter({ text, speed = 24 }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const units = useMemo(() => {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text), (part) => part.segment);
    }
    return Array.from(text);
  }, [text]);

  useEffect(() => {
    let position = 0;
    let timer;
    let cancelled = false;
    setDisplayed("");
    setDone(false);
    const writeNext = () => {
      if (cancelled) return;
      position += 1;
      setDisplayed(units.slice(0, position).join(""));
      if (position >= units.length) {
        setDone(true);
        return;
      }
      const current = units[position - 1];
      const pause = /[.!?\n]/.test(current) ? 170 : current === "," ? 95 : 0;
      timer = window.setTimeout(writeNext, speed + pause);
    };
    timer = window.setTimeout(writeNext, 550);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [units, speed]);

  return (
    <p className="typed-copy" aria-label={text}>
      {displayed}
      {!done && <span className="typing-caret" aria-hidden="true" />}
    </p>
  );
}

function PhotoBackdrop() {
  const photos = [
    `${import.meta.env.BASE_URL}images/nada-main.jpg`,
    `${import.meta.env.BASE_URL}images/nada-1.jpg`,
    `${import.meta.env.BASE_URL}images/nada-2.jpg`,
    `${import.meta.env.BASE_URL}images/nada-3.jpg`
  ];
  return (
    <div className="photo-backdrop" aria-hidden="true">
      {photos.map((photo, index) => (
        <img
          key={photo}
          className={`personal-photo personal-photo-${index + 1}`}
          src={photo}
          alt=""
          onError={(event) => { event.currentTarget.style.display = "none"; }}
        />
      ))}
      <div className="photo-vignette" />
    </div>
  );
}

function Lanterns() {
  const lanterns = useMemo(() => Array.from({ length: 28 }, (_, index) => ({
    left: `${(index * 37 + 5) % 98}%`,
    delay: `${(index % 9) * -2.1}s`,
    duration: `${19 + (index % 6) * 3}s`,
    scale: 0.52 + (index % 5) * 0.12,
    drift: `${index % 2 ? 1 : -1}${12 + (index % 5) * 5}px`
  })), []);
  return (
    <div className="lantern-layer" aria-hidden="true">
      <div className="sky-moon-glow" /><div className="sky-moon" />
      {Array.from({ length: 76 }, (_, index) => (
        <i key={index} className={`sky-star sky-star-${index % 4}`} style={{
          left: `${(index * 59.3) % 100}%`, top: `${(index * 31.7) % 78}%`,
          animationDelay: `${(index % 7) * -0.65}s`
        }} />
      ))}
      {lanterns.map((lantern, index) => (
        <div key={index} className="rising-lantern" style={{
          left: lantern.left, animationDelay: lantern.delay, animationDuration: lantern.duration,
          "--lantern-scale": lantern.scale, "--lantern-drift": lantern.drift
        }}>
          <div className="paper-lantern"><span /></div>
        </div>
      ))}
      <div className="lake-reflection" />
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [cleared, setCleared] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [mood, setMood] = useState(null);
  const [hugSent, setHugSent] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicError, setMusicError] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    document.body.dataset.step = String(step);
  }, [step]);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      setMusicError("");
      audio.volume = 0.6;
      await audio.play();
      setMusicOn(true);
    } catch (error) {
      setMusicOn(false);
      setMusicError(error instanceof Error ? error.message : "تعذر تشغيل ملف البيانو");
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startOnLoad = async () => {
      try {
        audio.volume = 0.6;
        await audio.play();
        setMusicOn(true);
        setMusicError("");
      } catch {
        setMusicOn(false);
        setMusicError("اضغط زر تشغيل البيانو مرة واحدة");
      }
    };

    startOnLoad();
  }, []);

  const go = (next) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (next === 4) window.setTimeout(celebrate, 650);
    if (next === 2) startMusic();
  };

  const clearCloud = (index) => {
    if (cleared.includes(index)) return;
    setCleared((current) => [...current, index]);
    if (cleared.length === clouds.length - 1) window.setTimeout(celebrate, 280);
  };

  const revealCard = (index) => {
    setRevealed((current) => current.includes(index) ? current : [...current, index]);
    if (revealed.length === 2) celebrate();
  };

  const sendHug = () => {
    setHugSent(true);
    celebrate();
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setMusicOn(false);
      return;
    }

    await startMusic();
  };

  return (
    <main className={`experience experience-step-${step}`}>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/soft-piano-original.mp3`}
        loop
        preload="auto"
        onEnded={() => setMusicOn(false)}
        onError={() => {
          setMusicOn(false);
          setMusicError("تعذر تحميل ملف البيانو");
        }}
      />
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.section key="welcome" className="page welcome-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }}>
            <AmbientHearts />
            <Header step={step} musicOn={musicOn} musicError={musicError} onToggleMusic={toggleMusic} />
            <div className="welcome-layout">
              <div className="welcome-copy">
                <p className="overline"><span /> A LITTLE PLACE, JUST FOR YOU</p>
                <h1>For the days<br />that need a little <em>light.</em></h1>
                <p className="intro-copy">Hi, DODA. I made you a small corner of the world where everything can slow down for a moment.</p>
                <p className="quiet-copy">No need to explain your mood. No need to pretend. Just a few little reminders that you are cared for.</p>
                <button className="primary-button" onClick={() => go(2)}>Come on in <ArrowRight size={17} /></button>
                <span className="tiny-footnote">TAKE YOUR TIME · THERE'S NO RUSH</span>
              </div>
              <div className="welcome-art" aria-hidden="true">
                <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                <div className="art-glow" />
                <div className="hero-heart-wrap"><Heart className="hero-heart" fill="currentColor" strokeWidth={0.8} /><span>DODA</span></div>
                <span className="art-sparkle sparkle-a">✦</span><span className="art-sparkle sparkle-b">✧</span><span className="art-sparkle sparkle-c">✦</span>
                <span className="art-caption">a little love note<br />for a lovely soul</span>
              </div>
            </div>
            <footer className="page-footer"><span>01 — 04</span><span>MADE WITH LOVE, FOR DODA</span></footer>
          </motion.section>
        )}

        {step === 2 && (
          <motion.section key="clouds" className="page clouds-page" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.45 }}>
            <AmbientHearts />
            <Header step={step} onBack={() => go(1)} musicOn={musicOn} musicError={musicError} onToggleMusic={toggleMusic} />
            <div className="stage-heading">
              <p className="overline"><span /> A SMALL RESET</p>
              <h2>Let's make a little<br /><em>room to breathe.</em></h2>
              <p>Choose a cloud and let it drift away. One at a time is more than enough.</p>
              <div className="progress-note"><span>{String(cleared.length).padStart(2, "0")}</span> / {String(clouds.length).padStart(2, "0")} LITTLE CLOUDS RELEASED</div>
            </div>
            <div className="cloud-constellation">
              {clouds.map((word, index) => {
                const isCleared = cleared.includes(index);
                return (
                  <motion.button
                    key={word}
                    className={`cloud-chip ${isCleared ? "cloud-cleared" : ""}`}
                    onClick={() => clearCloud(index)}
                    disabled={isCleared}
                    initial={{ opacity: 0, y: 12 }}
                    animate={isCleared ? { opacity: 0, scale: 0.72, y: -24, rotate: 8 } : { opacity: 1, y: [0, -4, 0] }}
                    transition={{ duration: isCleared ? 0.35 : 5 + (index % 3), delay: index * 0.04, repeat: isCleared ? 0 : Infinity }}
                  >
                    <span className="cloud-chip-icon"><Cloud size={18} strokeWidth={1.5} /></span>
                    <span>{isCleared ? "Released" : word}</span>
                    {!isCleared && <span className="chip-cross">×</span>}
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              {cleared.length > 0 && (
                <motion.div key={cleared.length} className="gentle-reminder" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <span className="reminder-spark">✧</span>{compliments[(cleared.length - 1) % compliments.length]}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="stage-bottom">
              {cleared.length === clouds.length ? (
                <button className="primary-button" onClick={() => go(3)}>There is something for you <ArrowRight size={17} /></button>
              ) : <span>YOU CAN LEAVE A CLOUD OR TWO. THIS IS YOUR SPACE.</span>}
            </div>
            <footer className="page-footer"><span>02 — 04</span><span>ONE SOFT MOMENT AT A TIME</span></footer>
          </motion.section>
        )}

        {step === 3 && (
          <motion.section key="keepsakes" className="page keepsakes-page" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.45 }}>
            <AmbientHearts />
            <Header step={step} onBack={() => go(2)} musicOn={musicOn} musicError={musicError} onToggleMusic={toggleMusic} />
            <div className="stage-heading keepsake-heading">
              <p className="overline"><span /> THREE THINGS TO KEEP</p>
              <h2>A few little things<br /><em>to remember.</em></h2>
              <p>Open each note whenever you're ready. They're yours to keep.</p>
            </div>
            <div className="keepsake-grid">
              {keepsakes.map((item, index) => {
                const isOpen = revealed.includes(index);
                return (
                  <motion.button
                    key={item.number}
                    className={`keepsake-card ${isOpen ? "is-open" : ""}`}
                    onClick={() => revealCard(index)}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.985 }}
                    layout
                  >
                    <div className="keepsake-topline"><span>{item.number}</span><span className="keepsake-icon">{index === 0 ? <Heart size={17} /> : index === 1 ? <Star size={17} /> : <Gift size={17} />}</span></div>
                    <p className="keepsake-eyebrow">{item.eyebrow}</p>
                    <h3>{item.title}</h3>
                    <AnimatePresence mode="wait">
                      {isOpen ? (
                        <motion.p className="keepsake-message" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                          {item.text}
                        </motion.p>
                      ) : (
                        <motion.span className="open-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>OPEN THIS NOTE <ArrowRight size={13} /></motion.span>
                      )}
                    </AnimatePresence>
                    <span className="keepsake-corner" />
                  </motion.button>
                );
              })}
            </div>
            <div className="stage-bottom keepsake-bottom">
              {revealed.length === keepsakes.length ? (
                <button className="primary-button" onClick={() => go(4)}>One last thing, DODA <Heart size={16} /></button>
              ) : <span>{revealed.length} OF 3 NOTES OPENED</span>}
            </div>
            <footer className="page-footer"><span>03 — 04</span><span>FOLDED WITH CARE</span></footer>
          </motion.section>
        )}

        {step === 4 && (
          <motion.section key="letter" className="page final-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.85 }}>
            <Lanterns />
            <PhotoBackdrop />
            <Header step={step} onBack={() => go(3)} musicOn={musicOn} musicError={musicError} onToggleMusic={toggleMusic} />
            <div className="final-layout">
              <div className="final-intro">
                <div className="final-heart"><Heart fill="currentColor" strokeWidth={0.5} /><span>DODA</span></div>
                <p className="final-overline">A LITTLE WISH UNDER A THOUSAND LIGHTS</p>
                <p className="final-small-line">For my favourite girl, with all my heart.</p>
              </div>
              <motion.article className="letter-panel" initial={{ opacity: 0, y: 20, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.7, duration: 0.9 }}>
                <div className="letter-panel-top"><span>DEAR DODA</span><span className="letter-rule" /><Heart size={13} fill="currentColor" /></div>
                <Typewriter text={finalLetter} speed={23} />
                <div className="letter-panel-bottom"><span>ALWAYS IN YOUR CORNER</span><span>♡</span></div>
              </motion.article>
              <div className="final-actions">
                <button className={`hug-button ${hugSent ? "hug-sent" : ""}`} onClick={sendHug}>
                  {hugSent ? <Check size={16} /> : <Heart size={16} fill="currentColor" />}
                  {hugSent ? "A hug is on its way" : "Send a little hug"}
                </button>
                <div className="mood-prompt">
                  {mood === null ? <>
                    <span>And how is your heart now?</span>
                    <div className="mood-scale">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                      <button key={number} onClick={() => { setMood(number); if (number > 6) celebrate(); }}>{number}</button>
                    ))}</div>
                  </> : <span className="mood-thankyou">Thank you for telling me. Your answer matters. ♡</span>}
                </div>
              </div>
            </div>
            <footer className="final-footer"><span>THE NIGHT IS STILL FULL OF LIGHT</span><span>MADE FOR DODA · WITH LOVE</span></footer>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
