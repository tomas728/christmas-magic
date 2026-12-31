import { useEffect, useRef, useState } from "react";
import {
  Snowflake,
  Sparkles,
  Mail,
  Volume2,
  VolumeX,
  Star,
} from "lucide-react";

// Change this value whenever you want to personalize the website.
const RECIPIENT_NAME = "MY SWEETY GIRL";
const LETTER_PASSWORD = "2222005";
const MEMORIES_PASSWORD = "962019";

const letterText = `After All This Time ? Always
Kan Nafsy Aktblk Fe War2a Bagd W Tab2a fe 2edk Bs M4 Ha3rf LL2sf Bassbb el Safr W El Kolyaa F 2olt Aktbhalk Hana B nafsy 
Wa74tni Awe Y Miraaa W Bagd Kan Nafsy Awe Takony Fe Ayam Mkont4 3arf Anam feha Mn Koter Mna 2al2an W kont 3ayz Aklmk
Daymn Kont Baftkrk 7ta M4 Fe El Za3l Bs Kont Baftkrk Wna Ana Nag7 Fe 7ayate Kont Ba2ol Mira lw Kant Mawgoda Kant Zamnha Hatfr7 Bya aweee >>
M4 Hansa Yom M kont Badwr 3la 48l Lasa W Kont Madyak W2tha Ane Lasa Malk2t4 W Kont Za3lan W2tha Ante Konte Za3lana 3la Za3le 
w Awl M la2it el 48l Nty Far7te Akter Mnyyyy W Yom el Gazma Maksftne444 Ana 3arf Ane Kont Wa74 Awe Ma3ky Zaman 72K 3liaa
Bs Walhe Ana Tol el Wa2t Ba2ol Ana la8ayt M Amot Motakd An Mafi4 7d Gah Wla Hyagy Ya7bne 2dl >><< 
 Ana Bagd Mabsot 34an Rag3na Tani Mmkn Akon Madyak Mnk Lasa Bs Ana Ba7bk Awe w Ma7bt4 8erk W 4akly M4 Ha3rf A7b 7d 2dk Y Zafta
 3ayzk Mabsota El Sana de 34an han54a Sawaaaa W 3ayz A2olk Ank Bansble Special One y Maramorty Merry Christmas & Happy New Year 2027 My Wonderful Girl ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️`;

const snowflakes = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${(index * 0.73) % 12}s`,
  duration: `${9 + ((index * 7) % 12)}s`,
  size: `${3 + ((index * 13) % 5)}px`,
}));

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
          }}
        />
      ))}
    </div>
  );
}

// Magical particles following the mouse.
function MagicCursor() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    let lastTime = 0;
    const timers = [];

    const createParticle = (x, y) => {
      const id = Date.now() + Math.random();

      setParticles((current) => [
        ...current.slice(-25),
        { id, x, y },
      ]);

      const timer = setTimeout(() => {
        setParticles((current) =>
          current.filter((particle) => particle.id !== id)
        );
      }, 900);

      timers.push(timer);
    };

    const handleMove = (event) => {
      const now = Date.now();

      if (now - lastTime > 45) {
        createParticle(event.clientX, event.clientY);
        lastTime = now;
      }
    };

    const handleClick = (event) => {
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 20 + Math.random() * 25;

        createParticle(
          event.clientX + Math.cos(angle) * distance,
          event.clientY + Math.sin(angle) * distance
        );
      }
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("click", handleClick);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="magic-cursor" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="magic-particle"
          style={{
            left: particle.x,
            top: particle.y,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

// Floating magical candles.
function FloatingCandles() {
  return (
    <div className="floating-candles" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <div
          className="candle"
          key={index}
          style={{
            left: `${10 + index * 19}%`,
            animationDelay: `${index * 0.8}s`,
          }}
        >
          <span className="candle-flame" />
          <span className="candle-body" />
        </div>
      ))}
    </div>
  );
}

// Decorated Christmas tree.
function ChristmasTree({ className }) {
  return (
    <div className={`pine ${className}`}>
      <i />

      <b />

      <span className="tree-lights" />

      <span className="tree-star">✦</span>
    </div>
  );
}

function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [musicOn, setMusicOn] = useState(false);
  const [magicCast, setMagicCast] = useState(false);
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [memoriesPasswordOpen, setMemoriesPasswordOpen] = useState(false);
  const [memoriesPasswordInput, setMemoriesPasswordInput] = useState("");
  const [memoriesPasswordError, setMemoriesPasswordError] = useState("");
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState(null);

  const audioRef = useRef(null);

  // Navigate through the opened memory photos with the keyboard.
  useEffect(() => {
    if (selectedMemoryIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedMemoryIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedMemoryIndex((current) => (current + 1) % 18);
      } else if (event.key === "ArrowLeft") {
        setSelectedMemoryIndex((current) => (current - 1 + 18) % 18);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMemoryIndex]);

  // Play or pause the background music.
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        audio.volume = 0.35;
        await audio.play();
        setMusicOn(true);
      } catch (error) {
        console.error("Music playback failed:", error);
        setMusicOn(false);
      }
    }
  };

  // Ask for the secret password before opening the magical letter.
  const openLetter = () => {
    setPasswordInput("");
    setPasswordError("");
    setPasswordOpen(true);
  };

  // Ask for the secret password before opening the memory gallery.
  const openMemories = () => {
    setMemoriesPasswordInput("");
    setMemoriesPasswordError("");
    setMemoriesPasswordOpen(true);
  };

  // Verify the memory-gallery password.
  const checkMemoriesPassword = () => {
    if (memoriesPasswordInput === MEMORIES_PASSWORD) {
      setMemoriesPasswordOpen(false);
      setMemoriesPasswordInput("");
      setMemoriesPasswordError("");
      setMemoriesOpen(true);
    } else {
      setMemoriesPasswordError("That password is not quite right. Try again. ✦");
    }
  };

  // Verify the password and reveal the letter when it is correct.
  const checkPassword = () => {
    if (passwordInput === LETTER_PASSWORD) {
      setPasswordOpen(false);
      setPasswordInput("");
      setPasswordError("");
      setMagicCast(true);
      setLetterOpen(true);

      setTimeout(() => {
        setMagicCast(false);
      }, 1200);

    }else if(passwordInput === "01202004308"){
      setPasswordError("Y Fal7a M4 Ra2m Fonk Aked ");
    } 
    else {
      setPasswordError("Yarb Ar7mny Mnha Ba2aaaaaaaaaaaaaa");
    }
  };

  return (
    <main>
      {/* Background Music */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/magical-theme.mp3`}
        loop
        preload="auto"
        onPause={() => setMusicOn(false)}
        onPlay={() => setMusicOn(true)}
      />

      <Snowfall />

      <MagicCursor />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* Header */}
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="A Christmas Letter home"
        >
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>

          <span>THE WINTER POST</span>
        </a>

        <div className="topbar-right">
          <span className="season-label">
            <span /> A SEASON OF MAGIC
          </span>

          <button
            className="sound-button"
            onClick={toggleMusic}
            aria-label={musicOn ? "Turn music off" : "Turn music on"}
            title={musicOn ? "Turn music off" : "Turn music on"}
          >
            {musicOn ? (
              <Volume2 size={17} />
            ) : (
              <VolumeX size={17} />
            )}

            <span>{musicOn ? "SOUND ON" : "SOUND OFF"}</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />

            DECEMBER, UNDER A SPELL

            <span className="eyebrow-line" />
          </div>

          <h1>
            Merry Christmas For My Lovely Girl
            <br />
            <em>Mira</em> <em>Halim Rizk </em> <em className="flower-tulip">🌷</em>
          </h1>

          <p className="hero-description">
            "Forever?"
            <br/>
"What?"
<br/>
"Will you keep loving me forever?"
<br />
"Until the stars burn out, until worlds cease to exist, until planets collide and suns wither away, until the moon fades and the seas and rivers run dry, until I grow old and my memories erode, until my tongue can no longer utter your name, until my heart beats for the very last time... only then might I stop—perhaps.❤️"
          </p>

          <button className="primary-button" onClick={openLetter}>
            <Mail size={17} />

            <span>OPEN YOUR LETTER</span>

            <span className="button-arrow">↗</span>
          </button>

          <div className="hero-footnote">
            <Sparkles size={13} />

            A little surprise, sealed just for you
          </div>
        </div>

        {/* Hogwarts Castle Scene */}
        <div
          className="castle-scene"
          aria-label="A magical Hogwarts-inspired winter castle beneath a starry sky"
        >
          <div className="moon" />

          <div className="star-field">
            {Array.from({ length: 22 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 43) % 100}%`,
                  top: `${(i * 29) % 67}%`,
                  animationDelay: `${(i % 5) * 0.6}s`,
                }}
              />
            ))}
          </div>

          <FloatingCandles />

          <div className="distant-hill hill-back" />

          {/* Castle */}
          <div className="castle">
            <div className="castle-spire spire-left">
              <span className="spire-window" />
              <span className="spire-flag">⚑</span>
            </div>

            <div className="castle-spire spire-right">
              <span className="spire-window" />
              <span className="spire-flag">⚑</span>
            </div>

            <div className="castle-spire spire-back">
              <span className="spire-window" />
            </div>

            <div className="castle-bridge bridge-left" />
            <div className="castle-bridge bridge-right" />

            <div className="castle-wing wing-left">
              <span />
              <span />
              <span />
            </div>

            <div className="castle-main">
              <div className="tower tower-left">
                <b />
                <i />
              </div>

              <div className="tower tower-center">
                <b />
                <i />
              </div>

              <div className="tower tower-right">
                <b />
                <i />
              </div>

              <div className="hall-roof" />

              <div className="hall-body">
                <span className="window w1" />
                <span className="window w2" />
                <span className="window w3" />
                <span className="door" />
              </div>
            </div>

            <div className="castle-wing wing-right">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="distant-hill hill-front" />

          {/* Christmas Trees */}
          <ChristmasTree className="pine-one" />
          <ChristmasTree className="pine-two" />
          <ChristmasTree className="pine-three" />

          <div className="scene-caption">
            <span />

            THE CASTLE IS WAITING

            <span />
          </div>
        </div>

        <div className="vertical-note">
          A WINTER TALE · EST. IN WONDER
        </div>
      </section>

      {/* Lower Section */}
      <section className="lower-section">
        <div className="ornament">
          <span />

          <Snowflake size={16} />

          <span />
        </div>

        <p className="lower-kicker">A NOTE FROM THE NORTH</p>

        <h2>
          Even the coldest night
          <br />
          can hold the <em>warmest magic.</em>
        </h2>

        <p className="lower-copy">
          A quiet winter evening, a glowing window, and a letter
          that travelled a very long way to find you.
        </p>

        <button className="text-button" onClick={openLetter}>
          DISCOVER WHAT'S INSIDE <span>→</span>
        </button>
      </section>


      {/* Childhood Memories Section */}
      <section className="memories-section">
        <div className="memories-ornament">
          <span />
          <Sparkles size={16} />
          <span />
        </div>

        <p className="memories-kicker">A LITTLE JOURNEY THROUGH TIME</p>

        <button
          className="memories-card"
          onClick={openMemories}
          aria-haspopup="dialog"
        >
          <span className="memories-card-icon">✧</span>
          <span className="memories-card-title">
            Some of our memories from back when we were little kids.
          </span>
          <span className="memories-card-hint">OPEN OUR MEMORY BOOK ↗</span>
        </button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>MADE WITH A LITTLE MAGIC</span>

        <span className="footer-star">✦</span>

        <span>HAPPY HOLIDAYS</span>
      </footer>

      {/* Password Protection */}
      {passwordOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setPasswordOpen(false)}
        >
          <section
            className="password-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button password-close"
              onClick={() => setPasswordOpen(false)}
              aria-label="Close password window"
            >
              ×
            </button>

            <div className="letter-topline">
              <Sparkles size={15} />
              SECRET ACCESS
              <Sparkles size={15} />
            </div>

            <div className="password-icon" aria-hidden="true">
              🔐
            </div>

            <h2 id="password-title">Aktby El Password W 34an 5adr Rbna Bala4 8aba2 </h2>

            <p className="password-description">
              Hint: 7aga Ana M4 Bansaha W Fadlt Fakrha 7ta W7na M4 Banklm
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                checkPassword();
              }}
            >
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                aria-label="Secret password"
                aria-describedby={passwordError ? "password-error" : undefined}
                placeholder="Enter password"
                value={passwordInput}
                onChange={(event) => {
                  setPasswordInput(event.target.value);
                  setPasswordError("");
                }}
              />

              {passwordError && (
                <p className="password-error" id="password-error" role="alert">
                  {passwordError}
                </p>
              )}

              <button className="letter-close password-submit" type="submit">
                UNLOCK THE MAGIC ✦
              </button>
            </form>
          </section>
        </div>
      )}


      {/* Childhood Memories Password */}
      {memoriesPasswordOpen && (
        <div
          className="modal-backdrop memories-backdrop"
          role="presentation"
          onClick={() => setMemoriesPasswordOpen(false)}
        >
          <section
            className="password-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memories-password-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button password-close"
              onClick={() => setMemoriesPasswordOpen(false)}
              aria-label="Close memory password window"
            >
              ×
            </button>

            <div className="letter-topline">
              <Sparkles size={15} />
              A SECRET MEMORY
              <Sparkles size={15} />
            </div>

            <div className="password-icon" aria-hidden="true">
              🔐
            </div>

            <h2 id="memories-password-title">Awl Yom Aklmna Fe Hwo El Password</h2>

            <p className="password-description">
              Ana Kont 2aylo Lekeeeeee Mn Asbo3 Wla 7aga Lama Namty Wna 2a3dt Adwrr.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                checkMemoriesPassword();
              }}
            >
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                aria-label="Memory book password"
                aria-describedby={memoriesPasswordError ? "memories-password-error" : undefined}
                placeholder="Enter password"
                value={memoriesPasswordInput}
                onChange={(event) => {
                  setMemoriesPasswordInput(event.target.value);
                  setMemoriesPasswordError("");
                }}
              />

              {memoriesPasswordError && (
                <p className="password-error" id="memories-password-error" role="alert">
                  {memoriesPasswordError}
                </p>
              )}

              <button className="letter-close password-submit" type="submit">
                UNLOCK OUR MEMORIES ✦
              </button>
            </form>
          </section>
        </div>
      )}

      {/* Childhood Memories Gallery */}
      {memoriesOpen && (
        <div
          className="modal-backdrop memories-backdrop"
          role="presentation"
          onClick={() => setMemoriesOpen(false)}
        >
          <section
            className="memories-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memories-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button memories-close"
              onClick={() => setMemoriesOpen(false)}
              aria-label="Close memories"
            >
              ×
            </button>

            <div className="letter-topline">
              <Sparkles size={15} />
              OUR LITTLE MEMORY BOOK
              <Sparkles size={15} />
            </div>

            <h2 id="memories-title">The Little Moments</h2>
            <p className="memories-modal-description">
              Some moments are too precious to be forgotten.
            </p>

            <div className="memories-gallery">
              {Array.from({ length: 18 }, (_, index) => (
                <figure className="memory-photo" key={index}>
                  <button
                    type="button"
                    onClick={() => setSelectedMemoryIndex(index)}
                    aria-label={`Open memory photo ${index + 1}`}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: 0,
                      border: 0,
                      background: "transparent",
                      cursor: "zoom-in",
                    }}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}images/memories/memory-${index + 1}.jpeg`}
                      alt={`A special memory ${index + 1}`}
                      loading="lazy"
                    />
                  </button>
                </figure>
              ))}
            </div>

            <p className="memories-footer-note">
              A collection of little moments, kept close forever. ♡
            </p>
          </section>
        </div>
      )}

      {/* Full-size Memory Photo Viewer */}
      {selectedMemoryIndex !== null && (
        <div
          role="presentation"
          onClick={() => setSelectedMemoryIndex(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 76px",
            background: "rgba(5, 10, 9, 0.94)",
            backdropFilter: "blur(10px)",
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedMemoryIndex(null)}
            aria-label="Close photo viewer"
            style={{
              position: "absolute",
              top: 18,
              right: 24,
              width: 44,
              height: 44,
              border: "1px solid rgba(230, 202, 151, 0.55)",
              borderRadius: "50%",
              background: "rgba(20, 31, 27, 0.9)",
              color: "#f5ead4",
              fontSize: 30,
              lineHeight: 1,
              cursor: "pointer",
            }}
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedMemoryIndex((current) => (current - 1 + 18) % 18);
            }}
            aria-label="Previous photo"
            style={{
              position: "absolute",
              left: 18,
              top: "50%",
              transform: "translateY(-50%)",
              width: 46,
              height: 46,
              border: "1px solid rgba(230, 202, 151, 0.55)",
              borderRadius: "50%",
              background: "rgba(20, 31, 27, 0.9)",
              color: "#f5ead4",
              fontSize: 28,
              cursor: "pointer",
            }}
          >
            ‹
          </button>

          <img
            src={`${import.meta.env.BASE_URL}images/memories/memory-${selectedMemoryIndex + 1}.jpeg`}
            alt={`A special memory ${selectedMemoryIndex + 1}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              display: "block",
              maxWidth: "100%",
              maxHeight: "calc(100vh - 100px)",
              width: "auto",
              height: "auto",
              objectFit: "contain",
              borderRadius: 8,
              boxShadow: "0 12px 55px rgba(0, 0, 0, 0.55)",
            }}
          />

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedMemoryIndex((current) => (current + 1) % 18);
            }}
            aria-label="Next photo"
            style={{
              position: "absolute",
              right: 18,
              top: "50%",
              transform: "translateY(-50%)",
              width: 46,
              height: 46,
              border: "1px solid rgba(230, 202, 151, 0.55)",
              borderRadius: "50%",
              background: "rgba(20, 31, 27, 0.9)",
              color: "#f5ead4",
              fontSize: 28,
              cursor: "pointer",
            }}
          >
            ›
          </button>

          <span
            style={{
              position: "absolute",
              bottom: 18,
              left: "50%",
              transform: "translateX(-50%)",
              color: "#f5ead4",
              fontSize: 13,
              letterSpacing: "2px",
              whiteSpace: "nowrap",
            }}
          >
            MEMORY {selectedMemoryIndex + 1} / 18
          </span>
        </div>
      )}

      {/* Magical Letter */}
      {letterOpen && (
        <div
          className={`modal-backdrop ${magicCast ? "spell-active" : ""}`}
          role="presentation"
          onClick={() => setLetterOpen(false)}
        >
          <section
            className="letter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setLetterOpen(false)}
              aria-label="Close letter"
            >
              ×
            </button>

            <div className="letter-topline">
              <Sparkles size={15} />

              THE WINTER POST

              <Sparkles size={15} />
            </div>

            <div className="wax-seal">
              <Star size={22} fill="currentColor" />
            </div>

            <p className="letter-to">A SPECIAL DELIVERY FOR MIRA HALIM RIZK</p>

            <h2 id="letter-title">{RECIPIENT_NAME}</h2>

            <div className="letter-divider">
              <span /> ✦ <span />
            </div>

            <p className="letter-body">{letterText}</p>

            <p className="letter-signoff">
              With warmth &amp; wonder,
              <em>Your Secret Christmas Friend</em>
            </p>

            <button
              className="letter-close"
              onClick={() => setLetterOpen(false)}
            >
              KEEP THE MAGIC ✦
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;