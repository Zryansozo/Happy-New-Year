import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { puppySound } from "./Sky";
import "./Browncess.css";

export function Portrait({ awake = true, worried = false }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((s) => (
        <g key={s} transform={"scale(" + s + " 1)"}>
          <g className="brownEar">
            <path
              fill="#ddb080"
              stroke="#965a42"
              strokeWidth="2"
              d="M16 -37 Q48 -62 65 -63 Q65 -38 58 -22 L65 -26 Q62 -9 43 4Z"
            />
            <path
              fill="#b37459"
              d="M31 -34 Q44 -49 58 -54 L53 -26 L59 -30 L47 -11Z"
            />
            <path fill="#ffc7aa" d="M37 -33 L54 -46 L47 -24 L52 -26 L45 -15Z" />
          </g>
        </g>
      ))}
      <path
        fill="#f1ce9e"
        stroke="#965a42"
        strokeWidth="2"
        d="M-54 -12 Q-51 -41 -19 -47L-23 -51L-5 -48L6 -54L5 -49Q49 -49 54 -10L62 3L55 1L61 17L52 14Q50 30 31 39Q0 58 -31 39Q-50 30 -52 14L-61 17L-55 1L-62 3Z"
      />
      <path
        fill="#ffefd3"
        d="M-37 -36Q-16 -51 11 -46Q37 -45 47 -23Q19 -33 11 -12L8 8H-9L-12 -12Q-17 -33 -42 -26Z"
      />
      <path
        fill="#fff6e5"
        d="M-54 5Q-29 15 -14 1Q0 -13 14 1Q31 16 54 5Q42 44 0 44Q-42 44 -54 5"
      />
      {[-1, 1].map((s) => (
        <g key={s} transform={"scale(" + s + " 1)"}>
          <path
            d={worried ? "M15 -30 Q22 -23 32 -22" : "M17 -22 Q24 -29 34 -25"}
            stroke="#ba8059"
            strokeWidth="3"
            fill="none"
          />
          <ellipse
            cx="39"
            cy="12"
            rx="10"
            ry="5"
            fill="#f8ad99"
            opacity=".72"
          />
          {awake ? (
            <g>
              <ellipse cx="27" cy="-6" rx="12" ry="13" fill="#a6744c" />
              <ellipse cx="27" cy="-7" rx="10.8" ry="11.7" fill="#322029" />
              <circle cx={27 - 3 * s} cy="-11" r="3.5" fill="white" />
              <circle cx={27 + 4 * s} cy="-3" r="1.6" fill="#ffe1b0" />
            </g>
          ) : (
            <path
              d="M16 -6 Q26 4 38 -7"
              fill="none"
              stroke="#462b2a"
              strokeWidth="4"
            />
          )}
        </g>
      ))}
      {awake && !worried && (
        <path
          fill="#e77b81"
          stroke="#653638"
          strokeWidth="2"
          d="M-8 22Q-8 46 0 44Q10 43 8 22"
        />
      )}
      <path
        d={
          worried
            ? "M-11 28 Q0 19 11 28"
            : "M-15 21Q-9 28 0 20Q9 28 15 21M0 20V13"
        }
        stroke="#633a32"
        fill="none"
        strokeWidth="2.5"
      />
      <path
        fill="#352429"
        d="M-12 8C-13 -2 13 -2 12 8Q10 16 0 17Q-10 16 -12 8"
      />
      <ellipse cx="-4" cy="5" rx="4" ry="2" fill="#9d8077" />
    </g>
  );
}

export default function Browncess({
  calm,
  effects,
  cover = false,
  phase = "idle",
  comfort,
}) {
  const curled = ["scared", "ask", "prompt"].includes(phase);
  const safe = phase === "comfort";
  const storm = phase !== "idle";
  const [alert, wake] = useState(false),
    root = useRef(),
    timer = useRef(),
    reaction = useRef();
  const awake = alert || curled || safe;
  useEffect(() => {
    if (!storm) return;
    clearTimeout(timer.current);
    wake(false);
    reaction.current?.revert();
    reaction.current = null;
  }, [storm]);
  useEffect(() => {
    const el = root.current,
      q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      if (calm) return;
      gsap.to(q(".flank"), {
        scaleY: 1.045,
        transformOrigin: "50% 100%",
        repeat: -1,
        yoyo: true,
        duration: 1.9,
        ease: "sine.inOut",
      });
      if (curled) {
        gsap.to(q(".lift"), {
          y: 20,
          x: -15,
          rotation: -10,
          transformOrigin: "50% 75%",
          duration: 0.65,
        });
        gsap.fromTo(
          q(".flank"),
          { x: -1.5 },
          { x: 1.5, duration: 0.11, yoyo: true, repeat: 11, delay: 0.48 },
        );
        return;
      }
      if (safe)
        gsap.fromTo(
          q(".petHeart"),
          { opacity: 1, y: 0, scale: 0.7 },
          { opacity: 0, y: -40, scale: 1.2, stagger: 0.14, duration: 1.2 },
        );
      if (awake) {
        gsap.to(q(".plume"), {
          rotation: -22,
          transformOrigin: "85% 87%",
          repeat: -1,
          yoyo: true,
          duration: 0.21,
          ease: "sine.inOut",
        });
        gsap.from(q(".lift"), {
          y: 21,
          rotation: 9,
          transformOrigin: "50% 80%",
          duration: 0.48,
          ease: "back.out(1.5)",
        });
      }
    }, el);
    function follow(e) {
      if (storm || !awake || calm || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const x = gsap.utils.clamp(
        -1,
        1,
        (e.clientX - r.left - r.width * 0.66) / r.width,
      );
      gsap.to(q(".look"), {
        x: x * 6,
        y: gsap.utils.clamp(-4, 4, (e.clientY - r.top - r.height * 0.5) * 0.03),
        rotation: x * 8,
        transformOrigin: "50% 75%",
        duration: 0.4,
        overwrite: true,
      });
    }
    window.addEventListener("pointermove", follow);
    return () => {
      window.removeEventListener("pointermove", follow);
      ctx.revert();
      gsap.killTweensOf(q(".look"));
      gsap.set(q(".look"), { clearProps: "transform,transformOrigin" });
    };
  }, [awake, calm, storm, curled, safe]);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      reaction.current?.kill();
    },
    [],
  );
  function pet() {
    if (storm && !safe) {
      comfort();
      if (effects) puppySound(false);
      return;
    }
    if (effects) puppySound(!awake);
    clearTimeout(timer.current);
    if (!safe) timer.current = setTimeout(() => wake(false), 12000);
    if (!awake) {
      wake(true);
      return;
    }
    if (calm) return;
    const q = gsap.utils.selector(root.current);
    reaction.current?.kill();
    reaction.current = gsap
      .timeline()
      .fromTo(
        q(".tilt"),
        { rotation: 0 },
        {
          rotation: -13,
          transformOrigin: "50% 80%",
          duration: 0.35,
          yoyo: true,
          repeat: 1,
        },
      )
      .fromTo(
        q(".petHeart"),
        { opacity: 1, y: 0, scale: 0.6 },
        { opacity: 0, y: -40, scale: 1.2, stagger: 0.1, duration: 0.8 },
        0,
      );
  }
  return (
    <button
      ref={root}
      className={(cover ? "pet " : "friend ") + "browncess"}
      aria-label="Pet Browncess"
      data-awake={awake}
      data-curl={curled}
      onClick={pet}
    >
      <svg viewBox="0 0 300 207" aria-hidden="true">
        <ellipse
          cx="151"
          cy="181"
          rx="127"
          ry="14"
          fill="#602b45"
          opacity=".24"
        />
        <g stroke="#b57e60" strokeWidth="2" strokeLinejoin="round">
          <path
            className="plume"
            fill="#ffefd9"
            d="M73 161Q-4 153 21 90L24 103Q30 54 91 70L79 74Q115 78 100 110Q81 89 61 110Q51 131 82 129Z"
          />
          <path
            className="flank"
            fill="#fffaec"
            d="M45 148Q30 87 104 78Q161 69 197 99L232 108L232 167Q193 191 78 177Q48 172 45 148Z"
          />
          <path
            fill="#f5dfbf"
            stroke="none"
            d="M47 143Q86 173 168 141L189 176Q65 192 47 143"
          />
          <path
            fill="#fff4de"
            d="M96 129Q119 140 107 160Q149 153 149 176Q145 187 88 181Q59 175 63 153"
          />
          {[163, 219].map((x) => (
            <g key={x} transform={"translate(" + x + " 0)"}>
              <path
                fill="#fff9ed"
                d="M-6 137L-10 172Q-14 188 9 188H36Q47 183 39 173Q36 166 23 166L21 146"
              />
              <path d="M31 187L29 179M20 187L19 180" stroke="#dab292" />
            </g>
          ))}
          <path
            fill="#fff1d8"
            d="M147 95L138 127L146 124L141 147L156 140L162 158L182 149L204 169L229 147L242 155L250 133L260 136L251 97Z"
          />
          <path
            fill="#e98197"
            d="M152 112Q200 138 248 109L244 126Q202 158 156 127Z"
          />
        </g>
        <g
          transform={
            awake ? "translate(201 75)" : "translate(201 96) rotate(9)"
          }
        >
          <g className="lift">
            <g className="look">
              <g className="tilt">
                <Portrait awake={awake} worried={curled} />
              </g>
            </g>
          </g>
        </g>
        <path
          fill="#ffd57a"
          stroke="#a76938"
          strokeWidth="2"
          d="M201 148C154 114 124 162 201 195C278 162 248 114 201 148Z"
        />
        <text
          x="201"
          y="171"
          textAnchor="middle"
          fontFamily="Georgia,serif"
          fontSize="24"
          fontWeight="bold"
          fill="#64312b"
        >
          Brown
        </text>
      </svg>
      <span
        className={"puppyBubble" + (storm ? " stormMessage" : "")}
        aria-live="polite"
        aria-atomic="true"
      >
        {safe
          ? "I feel safe with you now <3"
          : phase === "ask" || phase === "prompt"
            ? "Sophal, I'm scared T_T"
            : storm
              ? "Pet me!"
              : awake
                ? "Hi, Sophal!"
                : "Pet me!"}
        {phase === "prompt" && <span className="comfortHint">Pet me</span>}
        {!storm && <span aria-hidden="true">{"<3"}</span>}
      </span>
      {[0, 1, 2].map((i) => (
        <span
          aria-hidden="true"
          className="petHeart"
          key={i}
          style={{ left: 42 + 16 * i + "%", top: 8 + 9 * (i % 2) + "%" }}
        >
          {"<3"}
        </span>
      ))}
    </button>
  );
}
