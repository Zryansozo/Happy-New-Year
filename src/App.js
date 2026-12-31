import { handleWheel } from "./wheel";
import Quill from "./Quill";
import React, { useEffect, useState, useRef } from "react";
import {
  BookOpen,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Music2,
  SlidersHorizontal,
  X,
  Pause,
  CloudRain,
  Volume2,
  Moon,
  Flower2,
  Origami,
  Mail,
  RotateCcw,
  Phone,
  Bus,
  NotebookPen,
  Gamepad2,
  Ticket,
  Heart,
  Cake,
  Dog,
  Mountain,
  Candy,
  School,
  Star,
  Bookmark,
  Sun,
  Feather,
  Clock3,
  ChevronRight,
  ZoomIn,
  RotateCw,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  chapters,
  chat,
  poems,
  letter,
  memories,
  universe,
  track,
  midnight,
} from "./content";
import CoverPet from "./CoverPet";
import Browncess from "./Browncess";
import { LilyIcon } from "./Art";
import { Sky, sound, rainSound } from "./Sky";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/caveat/latin-500.css";
import "@fontsource/lora/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "./App.css";
import "./Theatre.css";

import Theatre from "./Theatre";
import { Renderer, Sculpture, turn } from "./Model";
import { paperSound } from "./Sky";
import Keepsake from "./Keepsake";
gsap.registerPlugin(ScrollTrigger);
const order = [0, 1, 2, 14, 3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 12, 13];
const two = (n) => String(n).padStart(2, "0");
function useSave(key, initial) {
  const [val, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lilies-" + key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("lilies-" + key, JSON.stringify(val));
    } catch {}
  }, [val, key]);
  return [val, set];
}
function Icon({ label, children, ...rest }) {
  return (
    <button className="icon" title={label} aria-label={label} {...rest}>
      {children}
    </button>
  );
}
function Dialog({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    let el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="panel">
        <div className="row">
          <h2>{title}</h2>
          <Icon label="Close" onClick={close}>
            <X />
          </Icon>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Chat({ n, calm }) {
  const [play, set] = useState(0);
  return (
    <>
      <div key={play} className="chat">
        {chat[n].map((line, i) => (
          <span
            key={i}
            className={line.startsWith(">") ? "mine" : ""}
            style={{ animationDelay: (calm ? 0 : i * 0.36) + "s" }}
          >
            {line.replace(/^>/, "")}
          </span>
        ))}
      </div>
      <button className="link" onClick={() => set(play + 1)}>
        <RotateCcw /> Replay
      </button>
    </>
  );
}
function Album() {
  const [i, set] = useState(0),
    [flip, F] = useState(false),
    [angle, A] = useState(-3),
    [zoom, Z] = useState(false);
  const captions = [
    "The salon · side by side",
    "The reindeer slippers",
    "Snow day with the pets",
  ];
  return (
    <div className="album">
      <button
        aria-label="Flip Polaroid"
        className={"photo " + (zoom ? "zoom" : "")}
        onPointerDown={(e) => {
          const a = e.currentTarget;
          a.setPointerCapture(e.pointerId);
          a.dataset.drag = 0;
        }}
        onPointerMove={(e) => {
          const a = e.currentTarget;
          if (a.hasPointerCapture(e.pointerId)) {
            a.dataset.drag =
              Number(a.dataset.drag) +
              Math.abs(e.movementX) +
              Math.abs(e.movementY);
            gsap.set(a, { x: "+=" + e.movementX, y: "+=" + e.movementY });
          }
        }}
        onPointerUp={(e) =>
          gsap.to(e.currentTarget, {
            x: 0,
            y: 0,
            duration: 0.75,
            ease: "elastic.out(1,.5)",
          })
        }
        style={{ transform: "rotate(" + angle + "deg)" }}
        onClick={(e) => {
          if (!(Number(e.currentTarget.dataset.drag) > 6)) F(!flip);
        }}
      >
        {flip ? (
          <strong>{captions[i]} ♡</strong>
        ) : (
          <img
            src={["90107", "34FD", "3D2B"][i] + ".jpg"}
            draggable="false"
            alt={captions[i]}
          />
        )}
        <span>
          {flip ? "See photo" : "Turn over"} · {i + 1}/3
        </span>
      </button>
      <div className="controls">
        <Icon
          label="Previous photo"
          onClick={() => {
            set((i + 2) % 3);
            F(false);
          }}
        >
          <ArrowLeft />
        </Icon>
        <Icon
          label="Rotate photo"
          onClick={() => A(angle >= 6 ? -6 : angle + 3)}
        >
          <RotateCw />
        </Icon>
        <Icon
          label="Enlarge photo"
          aria-pressed={zoom}
          onClick={() => Z(!zoom)}
        >
          <ZoomIn />
        </Icon>
        <Icon
          label="Next photo"
          onClick={() => {
            set((i + 1) % 3);
            F(false);
          }}
        >
          <ArrowRight />
        </Icon>
      </div>
    </div>
  );
}
function Objects({ n, calm, effects, go, toggleRain, rain, music, song }) {
  const [pick, P] = useState(-1),
    [wish, W] = useState(false);
  const items = n === 8 ? memories : universe;
  const icons =
    n === 8
      ? [Phone, Moon, Bus, BookOpen, Gamepad2, NotebookPen, Ticket, Heart]
      : [Cake, Dog, Mountain, Candy, Ticket, Music2, Feather, School];
  const name = items[pick]?.[0];
  const detail = useRef();
  useEffect(() => {
    detail.current?.scrollIntoView({
      block: "nearest",
      behavior: calm ? "instant" : "smooth",
    });
  }, [pick, calm]);
  return (
    <>
      <div className="grid shelf">
        {items.map(([label], i) => {
          const I = icons[i];
          return (
            <button
              key={label}
              aria-pressed={i === pick}
              onClick={() => {
                P(i);
                if (label === "Bedtime" && effects) sound(true);
              }}
            >
              <Keepsake name={label} />
              <I />
              {label}
            </button>
          );
        })}
      </div>
      {pick >= 0 && (
        <div ref={detail} className="reveal" key={pick}>
          <p>{items[pick][1]}</p>
          {name === "Roblox" && <Album />}
          {name === "A hug" && <Sculpture kind="hug" calm={calm} />}
          {name === "Browncess" && <Browncess calm={calm} effects={effects} />}
          {name === "Birthday" && (
            <button className="wish" onClick={() => W(!wish)}>
              {wish ? "✧   ♡   ✧" : "🕯️"}
              <br />
              {wish ? "Light again" : "Blow out the candle"}
            </button>
          )}
          {name === "Mountains" && (
            <button className="link" onClick={toggleRain}>
              {rain ? "Stop rain" : "Start rain"}
            </button>
          )}
          {name === "Poetry" && (
            <button className="link" onClick={() => go(16)}>
              Open poetry journal
            </button>
          )}
          {name === "Classroom" && <Sculpture kind="school" calm={calm} />}
          {["Moon", "Telephone"].includes(name) && (
            <div className={"day " + (wish ? "onCall" : "")}>
              <Sun />
              <Moon />
              <Sun />
            </div>
          )}
          {name === "Snacks" && (
            <button className="fridge" onClick={() => W(!wish)}>
              {wish ? (
                <>
                  <span>🍜 Lafing</span>
                  <span>
                    <Keepsake name="Snacks" /> Kinder Joy
                  </span>
                  <span>🥤 Coca-Cola</span>
                </>
              ) : (
                "Open the fridge"
              )}
            </button>
          )}
          {["Tickets", "Cinema"].includes(name) && (
            <button className="film" onClick={() => W(!wish)}>
              {wish
                ? "P.S. I Still Love You　♡　Always and Forever"
                : "▶　To All the Boys I’ve Loved Before"}
            </button>
          )}
          {name === "Music box" && (
            <button className="link" onClick={song}>
              {music ? "♫　Pause music" : "Wind the music box"}
            </button>
          )}
          {name === "Bus" && (
            <div className="road">
              <Bus />
            </div>
          )}
          {name === "Telephone" && (
            <button className="link" onClick={() => W(!wish)}>
              <Phone />
              {wish ? "End call" : "Pick up"}
            </button>
          )}
          {name === "Bedtime" && (
            <button className="link" onClick={() => sound(true)}>
              Play a silly sound
            </button>
          )}
        </div>
      )}
    </>
  );
}
function SubstackLink() {
  return (
    <div className="substackLink">
      <div aria-hidden="true">✦</div>
      <a
        href="https://iiiblamedostoevsky.substack.com/p/the-bird-that-failed-to-mime-love"
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby="substackHint"
      >
        <Feather aria-hidden="true" /> Read on Substack{" "}
        <ArrowUpRight aria-hidden="true" />
      </a>
      <span id="substackHint">Opens in a new tab.</span>
    </div>
  );
}
function Reader({ initial, close, open, go, effects }) {
  const [i, set] = useState(initial),
    [night, N] = useSave("night", false),
    [big, B] = useSave("big", false),
    [mark, M] = useSave("mark", -1);
  const [pages, split] = useState([]),
    [index, I] = useState(0),
    [cols, K] = useState(1),
    [source, S] = useState(false);
  const probe = useRef(),
    swipe = useRef(),
    wheelGesture = useRef({}),
    start = useRef(0);
  const [date, title, body, images] = poems[i];
  const isArticle = i === 13;
  const sealed = [4, 10].includes(i) && !open;
  const text = sealed
    ? "Sealed on March 25.\nSent on December 11 at 4:21 PM IST."
    : body;
  useEffect(() => {
    const el = probe.current;
    function measure() {
      const width = el.clientWidth,
        height = el.clientHeight;
      if (width < 10 || height < 10) return;
      const count = window.innerWidth <= 760 ? 1 : 2;
      K(count);
      const list = [];
      let a = 0;
      while (a < text.length) {
        let l = a + 1,
          r = text.length;
        while (l < r) {
          const mid = Math.ceil((l + r) / 2);
          el.textContent = text.slice(a, mid);
          if (el.scrollHeight > height) r = mid - 1;
          else l = mid;
        }
        if (l < text.length) {
          const end =
            Math.max(
              text.lastIndexOf(" ", l - 1),
              text.lastIndexOf("\n", l - 1),
            ) + 1;
          if (end > a) l = end;
        }
        list.push(text.slice(a, l));
        a = l;
      }
      if (isArticle && list.length) {
        // Keep the closing paragraph with its link when the last page is full.
        const last = list[list.length - 1];
        const cut = last.lastIndexOf("\n\n") + 2;
        const space = document.createElement("div");
        space.className = "substackLink";
        el.textContent = last;
        el.appendChild(space);
        if (cut > 1 && cut < last.length && el.scrollHeight > height) {
          list.splice(-1, 1, last.slice(0, cut), last.slice(cut));
        }
      }
      el.textContent = "";
      split(list);
      I(Math.floor(Math.min(start.current, list.length - 1) / count) * count);
    }
    const obs = new ResizeObserver(measure);
    obs.observe(el);
    measure();
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) measure();
    });
    return () => {
      alive = false;
      obs.disconnect();
    };
  }, [text, big, i, isArticle]);
  function move(dir) {
    const at = index + dir * cols;
    if (at < 0 || at >= pages.length) return;
    turn(dir);
    if (effects) paperSound();
    I(at);
    start.current = at;
  }
  function choose(j) {
    start.current = 0;
    I(0);
    set(j);
    S(false);
    turn(j > i ? 1 : -1);
  }
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") source ? S(false) : close();
      if (e.target.tagName === "SELECT") return;
      if (!source && e.key === "ArrowLeft") move(-1);
      if (!source && e.key === "ArrowRight") move(1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <div
      className={"reader " + (night ? "night " : "") + (big ? "large" : "")}
      role="dialog"
      aria-label="Poetry journal"
    >
      <div className="tools controls">
        <Icon label="Close" onClick={close}>
          <X />
        </Icon>
        <select
          value={i}
          aria-label="Choose writing"
          onChange={(e) => choose(Number(e.target.value))}
        >
          {order.map((j) => (
            <option key={j} value={j}>
              {poems[j][0]} · {poems[j][1]}
            </option>
          ))}
        </select>
        <Icon
          label="Bookmark"
          aria-pressed={mark === i}
          onClick={() => M(mark === i ? -1 : i)}
        >
          <Bookmark />
        </Icon>
        <Icon label="Text size" onClick={() => B(!big)}>
          Aa
        </Icon>
        <Icon label="Night mode" onClick={() => N(!night)}>
          {night ? <Sun /> : <Moon />}
        </Icon>
      </div>
      <div
        className="spread"
        onWheel={(e) =>
          handleWheel(e, e.currentTarget, wheelGesture.current, move)
        }
        onPointerDown={(e) => {
          swipe.current = [e.clientX, e.clientY];
          if (e.target.closest(".corner"))
            e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId) && swipe.current) {
            let dx = swipe.current[0] - e.clientX,
              el = e.currentTarget.querySelector(".leaf");
            el.dataset.fold = Math.min(
              0.87,
              Math.abs(dx) / e.currentTarget.clientWidth,
            );
            el.dataset.side = Math.sign(dx);
          }
        }}
        onPointerUp={(e) => {
          const dx = swipe.current?.[0] - e.clientX;
          e.currentTarget.querySelector(".leaf").dataset.fold = 0;
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) > Math.abs(swipe.current[1] - e.clientY)
          ) {
            move(Math.sign(dx));
            swipe.current = null;
          }
        }}
      >
        <div className="leaf" data-kind="leaf" />
        {Array.from({ length: cols }, (_, j) => (
          <section key={j} className="folio">
            <div className="running">
              {j ? date : (cols === 1 ? date + " · " : "") + title}
            </div>
            {!j && (
              <div className="lines measure" aria-hidden="true" ref={probe} />
            )}
            {isArticle && index + j === pages.length - 1 ? (
              <div className="articleEnd" key={index}>
                <div className="lines">{pages[index + j]}</div>
                <SubstackLink />
              </div>
            ) : (
              <div key={i + "-" + index} className="lines">
                {pages[index + j]}
                {sealed && !j && (
                  <button className="link" onClick={() => go(13)}>
                    Go to December 11
                  </button>
                )}
              </div>
            )}
            <small>{pages[index + j] ? index + j + 1 : "✦"}</small>
          </section>
        ))}
        <button
          className="corner prev"
          aria-label="Previous page"
          disabled={!index}
          onClick={() => {
            if (swipe.current) move(-1);
          }}
        />
        <button
          className="corner"
          aria-label="Next page"
          disabled={index + cols >= pages.length}
          onClick={() => {
            if (swipe.current) move(1);
          }}
        />
      </div>
      <div className="controls bottom">
        <Icon label="Back a page" disabled={!index} onClick={() => move(-1)}>
          <ArrowLeft />
        </Icon>
        <span>
          {index + 1}
          {cols > 1 && index + 1 < pages.length ? "–" + (index + 2) : ""} /{" "}
          {pages.length}
        </span>
        {images.length > 0 && (
          <button className="link" onClick={() => S(true)}>
            Originals
          </button>
        )}
        {mark >= 0 && mark !== i && (
          <Icon label="Read bookmark" onClick={() => choose(mark)}>
            <Bookmark />
          </Icon>
        )}
        {index + cols >= pages.length ? (
          <button className="link" onClick={close}>
            Done
          </button>
        ) : (
          <Icon label="Forward a page" onClick={() => move(1)}>
            <ArrowRight />
          </Icon>
        )}
      </div>
      {source && (
        <div className="originals">
          <button className="link" onClick={() => S(false)}>
            Back to book
          </button>
          {images.map((k) => (
            <img
              key={k}
              src={"pages/" + k + ".webp"}
              alt={title + " · original page"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
function PortraitStamp() {
  return (
    <i className="portraitStamp" aria-hidden="true">
      <i className="stampFrame">
        <img src="portrait-stamp.png" alt="" />
      </i>
      <i className="postmark">
        01 JAN
        <br />
        2027
      </i>
    </i>
  );
}
function Envelope({ onClick, label, stamped = false }) {
  return (
    <button className="envelope" onClick={onClick}>
      <span>
        <Heart fill="currentColor" />
      </span>
      {stamped && <PortraitStamp />}
      <b>{label}</b>
    </button>
  );
}
function Chapter({
  showPhoto,
  n,
  go,
  read,
  calm,
  effects,
  toggleRain,
  rain,
  music,
  song,
  opened,
  unseal,
  visited,
  remaining,
  preview,
  simulate,
  celebrate,
}) {
  const [date, title, note, quote] = chapters[n - 1];
  const [step, S] = useState(0);
  const [picked, pick] = useState(false);
  const [sealed, D] = useState(false);
  const end = remaining === 0;
  const closeBird = step === 2;
  const letterStart = useRef(null);
  React.useLayoutEffect(() => {
    const paper = letterStart.current;
    if (!paper) return;
    const pane = paper.closest(
      window.innerWidth <= 760 ? ".chapter" : ".rightPage",
    );
    const top =
      paper.getBoundingClientRect().top - pane.getBoundingClientRect().top;
    pane.scrollTop += top - 12;
  }, [step]);
  return (
    <article className={"chapter c" + n}>
      <div className="leftPage">
        {n >= 17 && <Origami className="returning" aria-hidden="true" />}
        <small>{date}</small>
        <h1 tabIndex="-1">
          {n === 17 && end ? "Happy New Year, Sophal" : title}
        </h1>
        {n === 18 && (
          <span className="lilyAside">
            {"(since you won’t let me give them to you in person :{)"}
          </span>
        )}
        {n === 18 && (
          <button
            type="button"
            className="christmasPrint"
            onClick={showPhoto}
            aria-label="View full Christmas photo"
          >
            <img
              src="christmas-tree.jpg"
              alt="Sophal pointing at a Christmas tree decorated with red bows and lights"
            />
          </button>
        )}
        {note && <p>{note}</p>}
        {quote && <blockquote>{quote}</blockquote>}
        <div className="flourish">❧</div>
      </div>
      <div className="rightPage">
        {n === 1 && <Quill read={read} />}
        {n === 1 && (
          <button className="link" onClick={() => go(2)}>
            <Feather /> Turn the first page
          </button>
        )}
        {chat[n] && n !== 4 && <Chat n={n} calm={calm} />}

        {n === 4 && (
          <>
            <Chat n={4} calm={calm} />
            <button className="link" onClick={() => read(14)}>
              Your eyes
            </button>
          </>
        )}
        {n === 7 && (
          <button className="link" onClick={() => read(0)}>
            February 12 · Let me read you
          </button>
        )}
        {n === 5 && (
          <button className="link" onClick={() => pick(!picked)}>
            {picked ? "Return the lily" : "Pick a lily"}
          </button>
        )}
        {[2, 5, 9].includes(n) && (
          <Sculpture
            key={String(picked)}
            kind="flower"
            count={picked ? 1 : visited.length}
          />
        )}
        {{
          2: [0],
          4: [1, 2],
          5: [3],
          6: [5, 6, 7, 8],
          9: [9],
          11: [9],
          15: [13],
        }[n]?.map((k) => (
          <button key={k} className="link work" onClick={() => read(k)}>
            <BookOpen />
            {poems[k][1]}
            <ChevronRight />
          </button>
        ))}
        {[6, 11, 12].includes(n) && (
          <>
            <Envelope
              label={sealed ? "Close drawer" : "Look inside the drawer"}
              onClick={() => D(!sealed)}
            />
            {sealed && (
              <p className="reveal">
                March 25 · 1:55 AM
                <br />
                Sealed until December 11
              </p>
            )}
          </>
        )}
        {[8, 10].includes(n) && (
          <Objects
            {...{ n, calm, effects, go, toggleRain, rain, music, song }}
          />
        )}

        {n === 13 &&
          (opened ? (
            <>
              <h2>Every ink bleed was for you.</h2>
              <button className="link" onClick={() => read(10)}>
                Read the letter
              </button>
            </>
          ) : (
            <Envelope
              label="Break the seal"
              onClick={() => {
                unseal(true);
                read(10);
              }}
            />
          ))}
        {n === 14 && (
          <>
            <div className="stars">
              {[11, 12].map((i) => (
                <button key={i} onClick={() => read(i)}>
                  <Star fill="#e8ab50" />
                  {poems[i][0]}
                  <br />
                  {poems[i][1]}
                </button>
              ))}
            </div>
            <button className="link" onClick={() => read(15)}>
              The earlier draft
            </button>
          </>
        )}
        {n === 15 && (
          <>
            <div className={closeBird ? "flight" : ""}>
              <Sculpture kind={step ? "bird" : "sheet"} calm={calm} />
            </div>
            <button className="link" onClick={() => S((step + 1) % 3)}>
              {["Fold the page", "Let it fly", "Fold again"][step]}
            </button>
          </>
        )}
        {n === 16 && (
          <div className="list">
            {order.map((i) => (
              <button key={i} onClick={() => read(i)}>
                <span>{poems[i][0]}</span>
                {poems[i][1]}
                <ChevronRight />
              </button>
            ))}
          </div>
        )}
        {n === 17 && (
          <>
            <Constellation visited={visited} go={go} />
            {end ? (
              <>
                <Sculpture
                  kind="flower"
                  count={Math.max(1, visited.length)}
                  calm={calm}
                />
                <button className="link" onClick={celebrate}>
                  Replay fireworks
                </button>
              </>
            ) : (
              <>
                <div className="dial">
                  {Array.from({ length: 12 }, (_, i) => (
                    <b
                      key={i}
                      style={{ transform: "rotate(" + i * 30 + "deg)" }}
                    />
                  ))}
                  <i style={{ rotate: -remaining / 120 + "deg" }} />
                  <i style={{ rotate: -remaining / 10 + "deg" }} />
                  <i style={{ rotate: -remaining * 6 + "deg" }} />
                </div>
                <div className="clock">
                  {[
                    Math.floor(remaining / 3600),
                    Math.floor(remaining / 60) % 60,
                    remaining % 60,
                  ]
                    .map(two)
                    .join(" : ")}
                </div>
                <p>Until January 1, 2027 · Midnight IST</p>
              </>
            )}
            {preview && (
              <button className="link" onClick={simulate}>
                {preview === 2 ? "Return to real time" : "Preview midnight"}
              </button>
            )}
          </>
        )}
        {n === 18 && (
          <>
            <Sculpture kind="flower" count={18} calm={calm} />
            {step ? (
              <div className="paper" ref={letterStart}>
                <div className="letterCrest">
                  <PortraitStamp />
                </div>
                {letter.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : (
              <Envelope stamped label="Open your letter" onClick={() => S(1)} />
            )}
          </>
        )}
      </div>
    </article>
  );
}
function Constellation({ visited, go }) {
  const pts = visited
    .filter((x) => x < 17)
    .sort((a, b) => a - b)
    .map((i) => [5 + (i - 1) * 6, 48 + Math.sin(i * 1.26) * 27, i]);
  return (
    <div className="skyline">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          points={pts.map(([x, y]) => x + "," + y).join(" ")}
          fill="none"
          stroke="#ffdfa6"
          strokeWidth=".5"
        />
      </svg>
      {pts.map(([x, y, i]) => (
        <button
          key={i}
          title={chapters[i - 1][1]}
          style={{ left: x + "%", top: y + "%" }}
          onClick={() => go(i)}
        >
          ✦
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [n, N] = useState(0),
    [modal, M] = useState(""),
    [page, P] = useState(0);
  const [rain, R] = useSave("rain", true),
    [effects, E] = useSave("effects", true),
    [calm, C] = useSave(
      "calm",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const [music, U] = useState(false),
    [noise, H] = useState(false),
    [error, err] = useState(false);
  const [visited, V] = useSave("visited", []),
    [opened, unseal] = useSave("opened", false),
    [savedChapter, L] = useSave("last", 0);
  const last =
    Number.isInteger(savedChapter) &&
    savedChapter >= 1 &&
    savedChapter <= chapters.length &&
    visited.includes(savedChapter)
      ? savedChapter
      : 0;
  const [now, tick] = useState(Date.now),
    [fake, F] = useState(false),
    [burst, Q] = useState(0);
  const wheelGesture = useRef({});
  const audio = useRef(),
    main = useRef(),
    firstCover = useRef(true);
  const remaining = fake ? 0 : Math.max(0, Math.ceil((midnight - now) / 1000));
  const end = !remaining;
  const preview = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? fake
      ? 2
      : 1
    : null;
  const go = (i, remember = true) => {
    if (effects) paperSound();
    if (n !== i) turn(i < n ? -1 : 1);
    if (i === 18 && !end) i = 17;
    M("");
    N(i);
    if (i) {
      firstCover.current = false;
      if (remember) L(i);
      V((a) => (a.includes(i) ? a : [...a, i]));
    }
  };
  const read = (i) => {
    if (effects) paperSound();
    P(i);
    M("read");
  };
  const celebrate = () => Q((x) => x + 1);
  const toggleRain = () => {
    if (rain) {
      rainSound(false);
      H(false);
    }
    R(!rain);
  };
  function song() {
    const a = audio.current;
    a.volume = 0.28;
    if (music) a.pause();
    else a.play().catch(() => err(true));
  }
  useEffect(() => {
    const sync = () => tick(Date.now());
    const id = setInterval(sync, 1000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (end && n >= 17) celebrate();
  }, [end, n]);
  useEffect(() => {
    const el = main.current;
    el.scrollTop = 0;
    if (n) el.querySelector("h1")?.focus({ preventScroll: true });
    if (calm) return;
    const ctx = gsap.context(() => {
      gsap.from(".chapter > *, .cover > *:not(.heroBook)", {
        opacity: 0,
        y: 14,
        stagger: 0.055,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
      if (n)
        gsap.to(".garden", {
          yPercent: -6,
          scrollTrigger: {
            trigger: el.firstChild.querySelector(".rightPage"),
            scroller:
              window.innerWidth <= 760
                ? el.firstChild
                : el.firstChild.querySelector(".rightPage"),
            start: "top top",
            end: "max",
            scrub: true,
          },
        });
    });
    return () => ctx.revert();
  }, [n, calm]);

  const openBook = () => {
    const cover = document.querySelector(".heroBook");
    if (cover?.dataset.busy) return;
    if (cover) cover.dataset.busy = "1";
    if (!cover || calm) return go(last || 1);
    if (effects) paperSound();
    gsap.to(cover.dataset, {
      open: 1,
      zoom: 1.8,
      duration: 0.85,
      ease: "power2.inOut",
      onComplete: () => {
        if (cover.isConnected) go(last || 1);
      },
    });
  };
  useEffect(() => {
    if (modal) return;
    function shift(dir) {
      if (n === 0) {
        if (
          dir > 0 &&
          !gsap.isTweening(document.querySelector(".heroBook")?.dataset)
        )
          openBook();
        return;
      }
      if (dir > 0 && (n === 18 || (n === 17 && !end))) return;
      go(n + dir);
    }
    function key(e) {
      if (e.repeat) return;
      if (e.key === "ArrowLeft") shift(-1);
      if (e.key === "ArrowRight") shift(1);
    }
    function wheel(e) {
      if (e.target.closest(".controls,select")) return;
      handleWheel(e, main.current, wheelGesture.current, shift);
    }
    let origin;
    function begin(e) {
      if (!e.target.closest("button,.model,select"))
        origin = [e.clientX, e.clientY];
    }
    function finish(e) {
      if (!origin) return;
      const dx = origin[0] - e.clientX,
        dy = origin[1] - e.clientY;
      origin = null;
      if (
        e.pointerType === "touch" &&
        Math.abs(dx) > 70 &&
        Math.abs(dx) > Math.abs(dy) * 1.8
      )
        shift(Math.sign(dx));
    }
    window.addEventListener("pointerdown", begin);
    window.addEventListener("pointerup", finish);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", begin);
      window.removeEventListener("pointerup", finish);
    };
  });
  function restart() {
    V([]);
    L(0);
    unseal(false);
    go(0);
  }
  const settings = [
    ["Music · " + track, Music2, music, song],
    ["Rain on glass", CloudRain, rain, toggleRain],
    [
      "Rain sounds",
      Volume2,
      noise,
      () => {
        if (!noise) R(true);
        rainSound(!noise);
        H(!noise);
      },
    ],
    ["Action sounds", Volume2, effects, () => E(!effects)],
    ["Calm mode", Moon, calm, () => C(!calm)],
  ];
  return (
    <div
      className={
        "app " +
        (calm ? "calm " : "") +
        (n ? "inside " : "") +
        (n >= 14 ? "lake " : "") +
        (n === 8 || n === 10 ? "warm" : "")
      }
      onClickCapture={(e) => {
        if (effects && e.target.closest("button")) sound(false);
      }}
    >
      <Theatre n={n} calm={calm} go={go} />
      {!n && (
        <CoverPet calm={calm} effects={effects} autoPlay={firstCover.current} />
      )}
      <Renderer calm={calm} />
      <div className="shade" />
      <Sky rain={rain && !(end && n >= 17)} calm={calm} burst={burst} />
      <audio
        ref={audio}
        loop
        preload="none"
        src="wave-to-earth-love.mp3"
        onPlaying={() => {
          U(true);
          err(false);
        }}
        onPause={() => U(false)}
      />
      <header>
        <button className="brand" onClick={() => go(0)}>
          <LilyIcon />
          For Sophal
        </button>
        <div className="controls">
          <Icon
            label={music ? "Pause music" : "Play music"}
            aria-pressed={music}
            onClick={song}
          >
            {music ? <Pause /> : <Music2 />}
          </Icon>
          <Icon label="Ambience settings" onClick={() => M("settings")}>
            <SlidersHorizontal />
          </Icon>
          <button className="chapters" onClick={() => M("index")}>
            <BookOpen /> Chapters
          </button>
        </div>
      </header>
      {error && (
        <button className="error" onClick={() => err(false)}>
          Music unavailable · Dismiss
        </button>
      )}
      {n > 0 && <div data-kind="leaf" className="pageGhost" />}
      <main ref={main} key={n}>
        {!n ? (
          <section className="cover">
            <div className="eyebrow">
              <span />
              ✦　2026　✦
              <span />
            </div>
            <h1>
              The Lilies
              <br />
              <em>I Never Gave You</em>
            </h1>
            <p>A year of poems, little moments, and you.</p>
            <button className="primary" onClick={openBook}>
              <BookOpen />
              {last ? "Continue reading" : "Open the journal"}
              <ArrowRight />
            </button>
            {last > 0 && (
              <button className="link" onClick={() => go(1)}>
                From the beginning
              </button>
            )}
            <button
              className="heroBook"
              aria-label="Untie the journal"
              onClick={openBook}
              data-kind="cover"
              data-open="0"
            >
              <span>❀</span>
            </button>
          </section>
        ) : (
          <Chapter
            showPhoto={() => M("christmas")}
            {...{
              n,
              go,
              read,
              calm,
              effects,
              toggleRain,
              rain,
              music,
              song,
              opened,
              unseal,
              visited,
              remaining,
              preview,
              simulate: () => F(!fake),
              celebrate,
            }}
          />
        )}
      </main>
      {!n ? (
        <footer>
          <button onClick={() => go(17, false)}>
            <Clock3 />
            {end ? "Happy 2027" : "Midnight IST"}
          </button>
          <button onClick={() => go(16, false)}>
            <Feather />
            Poetry
          </button>
        </footer>
      ) : (
        <footer>
          <Icon label="Previous chapter" onClick={() => go(n - 1)}>
            <ArrowLeft />
          </Icon>
          <button className="progress" onClick={() => M("index")}>
            <span className="fresh" key={n}>
              <LilyIcon />
            </span>
            {two(n)} / 18
          </button>
          {n === 18 ? (
            <button onClick={() => go(0)}>
              Home <Heart />
            </button>
          ) : n === 17 && !end ? (
            <button onClick={() => go(16)}>
              Journal <BookOpen />
            </button>
          ) : (
            <button onClick={() => go(n + 1)}>
              {n === 17 ? "Your letter" : "Next"} <ArrowRight />
            </button>
          )}
        </footer>
      )}
      {n >= 6 && n < 13 && (
        <Icon label="Sealed letter" id="drawer" onClick={() => M("drawer")}>
          <Mail />
        </Icon>
      )}
      {modal === "drawer" && (
        <Dialog title="March 25 · 1:55 AM" close={() => M("")}>
          <Envelope
            label="December 11 · Break the seal"
            onClick={() => go(13)}
          />
        </Dialog>
      )}
      {modal === "christmas" && (
        <Dialog title="Sophal" close={() => M("")}>
          <img
            className="christmasFull"
            src="christmas-tree.jpg"
            alt="Sophal beside the Christmas tree"
          />
        </Dialog>
      )}
      {modal === "settings" && (
        <Dialog title="Ambience" close={() => M("")}>
          {settings.map(([label, I, on, fn]) => (
            <button
              className="setting"
              key={label}
              onClick={fn}
              aria-pressed={on}
            >
              <I />
              {label}
              <span>{on ? "On" : "Off"}</span>
            </button>
          ))}
        </Dialog>
      )}
      {modal === "index" && (
        <Dialog title="Chapters" close={() => M("")}>
          <small>{visited.length} of 18 lilies collected</small>
          <div className="garland">
            {visited.map((i) => (
              <span key={i}>
                <LilyIcon />
              </span>
            ))}
          </div>
          <div className="list">
            {chapters.map(([date, t], i) => (
              <button
                aria-current={i === n - 1 ? "step" : undefined}
                key={t}
                onClick={() => go(i + 1)}
                disabled={i === 17 && !end}
              >
                <span>{two(i + 1)}</span>
                {t}
                {visited.includes(i + 1) ? <Flower2 /> : <ChevronRight />}
              </button>
            ))}
          </div>
          <button className="link" onClick={() => M("reset")}>
            <RotateCcw /> Start over
          </button>
        </Dialog>
      )}
      {modal === "reset" && (
        <Dialog title="Clear reading progress?" close={() => M("")}>
          <button className="primary" onClick={restart}>
            Start over
          </button>
        </Dialog>
      )}
      {modal === "read" && (
        <Reader
          go={go}
          effects={effects}
          initial={page}
          close={() => {
            // Ignore any remaining momentum from the reader on the chapter below.
            wheelGesture.current = { last: performance.now(), consumed: true };
            M("");
          }}
          open={opened}
        />
      )}
    </div>
  );
}
