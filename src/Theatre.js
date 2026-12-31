import React, { memo, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const seed = (i) => Math.abs(Math.sin(i * 35.53) * 671.324) % 1;

function Curtain({ right }) {
  const [pulled, pull] = useState(false);
  return (
    <button
      className={"wing " + (right ? "right " : "") + (pulled ? "pulled" : "")}
      aria-label={right ? "Draw right curtain" : "Draw left curtain"}
      onClick={() => pull(!pulled)}
    >
      <svg viewBox="0 0 280 900" preserveAspectRatio="none">
        <path fill="#832140" d="M0 0H276Q245 311 96 534Q175 738 191 900H0Z" />
        {seq(6, (i) => {
          const x = 282 - i * 46,
            t = 97 - i * 16,
            y = 194 - i * 32;
          return (
            <path
              key={i}
              fill="url(#silk)"
              d={`M${x - 54} -12H${x} Q${x * 0.91} 309 ${t} 533 Q${y * 0.96} 773 ${y} 920 H${y - 43} Q${y * 0.78} 732 ${t - 22} 527 Q${x * 0.62} 295 ${x - 54} -12`}
            />
          );
        })}
        <path
          d="M267 0Q240 305 89 534Q170 745 181 900"
          stroke="#ffd583"
          fill="none"
          strokeWidth="4"
        />
        <path
          d="M258 0Q232 304 82 534Q162 745 173 900"
          stroke="#ffe3a0"
          fill="none"
          strokeWidth="2"
          strokeDasharray="3 5"
        />
        <g fill="none" stroke="url(#brass)" strokeWidth="7">
          <path d="M-10 472Q40 525 99 518M-10 500Q47 543 99 526M96 520Q169 548 143 614" />
        </g>
        <g fill="url(#brass)">
          <circle cx="101" cy="521" r="15" />
          <circle cx="143" cy="612" r="11" />
          <path d="M136 620L120 688Q137 699 159 690L151 620Z" />
        </g>
      </svg>
    </button>
  );
}
function Village() {
  return (
    <g>
      <path
        fill="#775571"
        d="M0 640Q200 530 460 638T980 642Q1330 530 1600 614V720H0Z"
      />
      {seq(43, (i) => {
        const x = 60 + i * 36,
          y = 637 + 55 * Math.sin((x - 373) * 0.004) + seed(i) * 28;
        return (
          <g
            key={i}
            transform={`translate(${x},${y}) scale(${0.6 + seed(i + 22) * 0.6})`}
          >
            <path
              fill={["#ce737a", "#ac5b70", "#ffe1ae", "#f69880"][i % 4]}
              d="M0 0V-34L17-52L35-34V0Z"
            />
            <path d="M-5-32L17-57L40-32H33L17-47L2-32Z" fill="#673553" />
            <path
              d="M7-26h7v9H7zM22-26h7v9h-7zM8-11h6v7H8zM22-11h7v7h-7z"
              className="windows"
              style={{ animationDelay: -i * 0.17 + "s" }}
              fill="#fff3a9"
            />
          </g>
        );
      })}
      <path fill="url(#pond)" d="M0 680Q370 657 780 690T1600 678V841H0Z" />
      {seq(66, (i) => (
        <rect
          key={i}
          className="ripple"
          x={seed(i) * 1550}
          y={692 + seed(i + 8) * 90}
          width={12 + seed(i + 3) * 85}
          height="3"
          rx="2"
          fill="#ffe2bc"
          opacity=".64"
          style={{ animationDelay: -i * 0.5 + "s" }}
        />
      ))}
    </g>
  );
}
function Land({ level }) {
  const line =
    level === 1
      ? "M-80 490L232 311L405 467L499 407L775 596L999 486L1172 306L1256 396L1402 275L1690 501V770H-80Z"
      : "M-80 428L209 533L349 458L600 612L815 647L1065 578L1272 454L1470 500L1680 360V800H-80Z";
  return (
    <g className={"ridge ridge" + level}>
      <path
        d={line}
        stroke="#ffeed1"
        strokeWidth="6"
        fill={level === 1 ? "#dda4ae" : "#ba8299"}
      />
      {level === 1 ? (
        <path
          fill="#ffebce"
          d="M117 405L232 311L347 416L268 376L282 409L219 355L187 389L188 366ZM1060 423L1172 306L1256 396L1198 364L1200 391L1166 350L1131 399L1125 380ZM1315 350L1402 275L1490 342L1416 315L1410 342L1380 309Z"
        />
      ) : (
        seq(46, (i) => (
          <use
            key={i}
            href="#pine"
            transform={`translate(${i * 36} ${563 + 125 * Math.sin(i * 0.071)}) scale(${0.44 + seed(i) * 1.3})`}
            fill="#92617b"
          />
        ))
      )}
    </g>
  );
}
function Flowers({ right }) {
  return (
    <g transform={right ? "translate(1600 0) scale(-1 1)" : ""}>
      {seq(15, (i) => (
        <use
          key={i}
          href="#pine"
          fill={i % 2 ? "#4d5260" : "#55596a"}
          transform={`translate(${i * 37},788) scale(${(16 - i) * 0.13 + seed(i) * 0.75})`}
        />
      ))}
      <path d="M0 596Q240 652 461 761Q631 832 743 900H0Z" fill="#3d4e51" />
      {seq(20, (i) => (
        <use
          key={i}
          href="#sprig"
          transform={`translate(${i * 31},${732 + i * 10}) rotate(${seed(i) * 90 - 35}) scale(${0.6 + seed(i + 3)})`}
          fill={["#608278", "#8da886", "#466864", "#bdaf79"][i % 4]}
        />
      ))}
      {[
        [210, 649, 1.1, -24],
        [339, 722, 0.88, 31],
        [140, 801, 1.15, -54],
        [462, 810, 0.76, -8],
        [292, 862, 0.83, 43],
        [569, 883, 0.5, 66],
      ].map(([x, y, s, r], i) => (
        <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} key={i}>
          <use
            className="petals"
            style={{ animationDelay: -i + "s" }}
            href="#bloom"
          />
        </g>
      ))}
    </g>
  );
}
function StormSky() {
  return (
    <>
      <defs>
        <linearGradient id="rainBank" x2="0" y2="1">
          <stop stopColor="#dbc8ea" />
          <stop offset=".55" stopColor="#ab91ca" />
          <stop offset="1" stopColor="#7c689d" />
        </linearGradient>
        <path
          id="piledCloud"
          d="M-207 0Q-201-36-151-33Q-139-86-73-71C-43-144 62-122 79-68Q141-82 151-36Q201-41 215 0Q77 20-207 0"
        />
      </defs>
      <g className="stormWeather" opacity="0">
        {[318, 1282].map((x, i) => (
          <g key={x} transform={"translate(" + x + " " + (i ? 219 : 235) + ")"}>
            <g
              className="shower"
              stroke="#e8e4ff"
              strokeWidth="3"
              strokeLinecap="round"
            >
              {seq(30, (j) => (
                <path
                  key={j}
                  d={
                    "M" +
                    (seed(j + 90) * 315 - 145) +
                    " " +
                    (seed(j + 15) * 250 + 2) +
                    "l-8 22"
                  }
                />
              ))}
            </g>
            <g transform={i ? "translate(-58 0)" : "translate(58 0) scale(-.86 1.25)"}>
              <g
                className={"fork fork" + i}
                opacity="0"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1"
                strokeDashoffset="1"
                style={{ filter: "drop-shadow(0 0 5px #fff7bc)" }}
              >
                <path
                  pathLength="1"
                  d="M-37 -6L20 65L-9 72L58 147L22 141L93 251"
                  stroke="#8b6894"
                  strokeWidth="17"
                />
                <path
                  pathLength="1"
                  d="M-37 -6L20 65L-9 72L58 147L22 141L93 251"
                  stroke="#fff4aa"
                  strokeWidth="12"
                />
                <path
                  pathLength="1"
                  d="M-37 -6L20 65L-9 72L58 147L22 141L93 251"
                  stroke="#fffff3"
                  strokeWidth="6"
                />
                <path
                  pathLength="1"
                  d="M2 84L-43 112L-35 120L-71 174M55 144L94 163L91 176L129 204"
                  stroke="#fff9de"
                  strokeWidth="4"
                />
              </g>
            </g>
            <g
              className={"rainBank bank" + i}
              style={{ filter: "drop-shadow(0 6px 5px #47305742)" }}
            >
              <use
                href="#piledCloud"
                fill="url(#rainBank)"
                stroke="#f2d9ea"
                strokeWidth="2"
              />
              <use
                href="#piledCloud"
                transform="translate(-68 12) scale(.71 .63)"
                fill="url(#rainBank)"
              />
              <use
                href="#piledCloud"
                transform="translate(99 9) scale(.55 .43)"
                fill="#c3add9"
              />
            </g>
          </g>
        ))}
      </g>
    </>
  );
}
function Scenery() {
  return (
    <svg
      className="land"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {Object.entries({
          silk: [
            "#75213f",
            "#ae3457",
            "#d55b79",
            "#e28290",
            "#b33860",
            "#791c40",
          ],
          brass: ["#b06535", "#ffe594", "#e5ab4d", "#fff3a8", "#a25c31"],
          pond: ["#ffb996", "#f7adab", "#f9c3a1", "#bb839e"],
          bud: ["#bf3e68", "#fa869c", "#fff0e6", "#ffbcc0"],
        }).map(([id, colors]) => (
          <linearGradient key={id} id={id}>
            {colors.map((c, i) => (
              <stop offset={i / (colors.length - 1)} key={c} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <path
          id="pine"
          d="M0 0L-5-3L-5-21L-31-19L-13-45L-27-42L-11-62L-21-59L-9-80L-15-78L0-117L15-78L9-80L21-59L11-62L27-42L13-45L31-19L5-21L5-3Z"
        />
        <g id="sprig">
          <path
            d="M0 0Q-14-51 0-150"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          {seq(7, (i) => (
            <path
              key={i}
              transform={`translate(-6 ${-20 - i * 18}) scale(${i % 2 ? 1 : -1},1)`}
              d="M0 0Q4-50 50-50Q38-9 0 0"
            />
          ))}
        </g>
        <g id="bloom">
          {seq(6, (i) => (
            <g key={i} transform={"rotate(" + i * 60 + ")"}>
              <path
                d="M0 6Q-52-54 -7-106Q-4-89 17-63Q42-29 0 6"
                fill="url(#bud)"
                stroke="#fbe2cc"
                strokeWidth="1.3"
              />
              <path fill="#d55067" d="M0 0Q-9-49-6-84L3-29Z" />
              {seq(5, (j) => (
                <circle
                  key={j}
                  cx={j % 2 ? -10 : 7}
                  cy={-17 - 7 * j}
                  r="1.7"
                  fill="#9c385b"
                />
              ))}
            </g>
          ))}
          {seq(6, (i) => (
            <g key={i} transform={"rotate(" + i * 60 + ")"}>
              <path
                d="M0 0Q14-24 9-36"
                stroke="#ffe38b"
                strokeWidth="3"
                fill="none"
              />
              <ellipse cx="9" cy="-36" rx="6" ry="3" fill="#ac5038" />
            </g>
          ))}
        </g>
      </defs>
      <g className="clouds" fill="#fff4dc">
        {seq(11, (i) => (
          <path
            key={i}
            transform={`translate(${seed(i) * 1530},${140 + seed(i + 3) * 340}) scale(${0.45 + seed(i + 5)})`}
            d="M-160 0Q-152-19 -106-22Q-84-68 -40-43Q-2-122 57-45Q96-54 105-21Q142-20 155 0Z"
          />
        ))}
      </g>
      <defs>
        <radialGradient id="glowBehindPeaks">
          <stop stopColor="#fffbe6" />
          <stop offset="1" stopColor="#fff4e9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect
        className="stormTint"
        opacity="0"
        width="1600"
        height="900"
        fill="#8579a8"
      />
      <ellipse
        className="stormGlow"
        opacity="0"
        cx="1110"
        cy="435"
        rx="480"
        ry="290"
        fill="url(#glowBehindPeaks)"
      />
      <StormSky />
      <Land level={1} />
      <Land level={2} />
      <Village />
      <path d="M0 811Q830 749 1600 811V920H0Z" fill="#90475a" />
      <path d="M0 807Q830 745 1600 807V900H0Z" fill="#d28670" />
      {seq(14, (i) => (
        <path
          key={i}
          stroke="#85314b"
          strokeWidth="2"
          opacity=".3"
          d={`M${390 + i * 63} 779L${70 + i * 113} 918`}
        />
      ))}
      <g className="garden">
        <Flowers />
        <Flowers right />
      </g>
    </svg>
  );
}
function Theatre({ n, calm, go }) {
  const ref = useRef(),
    [wish, W] = useState(0),
    [lit, L] = useState(true);
  useEffect(() => {
    if (!calm && !n && !sessionStorage.getItem("raised")) {
      sessionStorage.setItem("raised", "yes");
      gsap.fromTo(
        ".wing",
        { width: "29%" },
        {
          width: "18%",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "width",
        },
      );
    }
  }, [n, calm]);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".land", {
        scale: n ? (n >= 14 ? 1.32 : 1.12) : 1,
        xPercent: n ? Math.sin(n * 0.8) * 4 : 0,
        yPercent: n ? -4 : 0,
        duration: calm ? 0 : 1.25,
        ease: "power2.inOut",
      });
      if (n && !calm)
        gsap.fromTo(
          ".wing",
          { width: "27%" },
          {
            width: "10%",
            duration: 1.18,
            ease: "power3.out",
            clearProps: "width",
          },
        );
    }, ref);
    return () => ctx.kill(false);
  }, [n, calm]);
  return (
    <div
      className={
        "theatre act" + (n < 6 ? 1 : n < 9 ? 2 : n < 11 ? 3 : n < 14 ? 4 : 5)
      }
      ref={ref}
    >
      <Scenery />
      {!n && (
        <>
          <button
            className="lantern"
            aria-label="Candle"
            aria-pressed={lit}
            onClick={() => L(!lit)}
          >
            <i />
            <b />
          </button>
          <button
            className="deskMail"
            aria-label="Letter in the drawer"
            onClick={() => go(6)}
          >
            ♥
          </button>
        </>
      )}
      <div className="grain" />
      <div className="valance">
        {seq(7, (i) => (
          <b key={i} />
        ))}
      </div>
      <Curtain />
      <Curtain right />
      <div className="cords">
        {[12, 18, 25, 32, 68, 75, 82, 88].map((x, i) => (
          <button
            key={x}
            aria-label={
              i === 6 ? "Moon · go to midnight" : "Swing star " + (i + 1)
            }
            onPointerDown={(e) => {
              e.currentTarget.dataset.y = e.clientY;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              let a = e.currentTarget;
              if (a.hasPointerCapture(e.pointerId))
                a.style.marginTop =
                  Math.max(0, Math.min(60, e.clientY - Number(a.dataset.y))) +
                  "px";
            }}
            onPointerUp={(e) => {
              let a = e.currentTarget;
              if (parseFloat(a.style.marginTop) > 34 && !n) go(1);
              a.style.marginTop = "0px";
            }}
            onClick={() => (i === 6 ? go(17) : W(wish + 1))}
            style={{
              left: x + "%",
              height: [26, 19, 30, 15, 16, 19, 29, 21][i] + "%",
              animationDelay: -i * 1.6 + "s",
            }}
          >
            <span key={wish}>{i === 6 ? "☾" : i % 2 ? "✦" : "★"}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
export default memo(Theatre, (a, b) => a.n === b.n && a.calm === b.calm);
