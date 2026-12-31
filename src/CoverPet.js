import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Browncess from "./Browncess";
import { distantThunder } from "./Sky";
import "./Storm.css";

export default function CoverPet({ effects, calm, autoPlay }) {
  const [phase, set] = useState(autoPlay ? "approach" : "idle");
  const initial = useRef({ autoPlay, effects });
  const button = useRef(null),
    audio = useRef(null),
    tint = useRef(0),
    tasks = useRef([]);
  const active = ["approach", "scared", "ask", "prompt"].includes(phase);
  const quiet =
    calm || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function cancel() {
    tasks.current.forEach(clearTimeout);
    tasks.current = [];
    audio.current?.();
    audio.current = null;
  }
  useEffect(() => {
    if (initial.current.autoPlay) schedule(initial.current.effects);
    return cancel;
  }, []);
  useEffect(() => {
    if (!effects) {
      audio.current?.();
      audio.current = null;
    }
  }, [effects]);
  function start() {
    if (phase !== "idle") return;
    set("approach");
    schedule(effects);
  }
  function schedule(withSound) {
    tasks.current = [
      setTimeout(() => set("scared"), 2000),
      setTimeout(() => set("ask"), 4000),
      setTimeout(() => set("prompt"), 6000),
      setTimeout(() => set("idle"), 20000),
    ];
    if (withSound) audio.current = distantThunder();
  }
  function comfort() {
    if (!active) return;
    cancel();
    set("comfort");
    tasks.current = [setTimeout(() => set("idle"), 8000)];
  }
  useLayoutEffect(() => {
    const app = button.current.closest(".app");
    const ctx = gsap.context(() => {
      if (!active) {
        if (tasks.current.length)
          gsap.fromTo(
            ".stormTint",
            { opacity: tint.current },
            { opacity: 0, duration: quiet ? 0 : 1.4 },
          );
        return;
      }
      const scene = gsap.timeline();
      scene.to(".stormTint", { opacity: 0.68, duration: quiet ? 0 : 1.5 }, 0);
      scene.to(".stormWeather", { opacity: 1, duration: quiet ? 0 : 1.2 }, 0);
      if (quiet) {
        scene.set(".fork", { opacity: 0.58, strokeDashoffset: 0 }, 0);
        return;
      }
      scene
        .from(".bank0", { x: -260, duration: 1.45, ease: "power2.out" }, 0)
        .from(".bank1", { x: 260, duration: 1.45, ease: "power2.out" }, 0)
        .to(
          ".shower path",
          {
            x: -24,
            y: 66,
            opacity: 0,
            duration: 0.84,
            stagger: { each: 0.017, repeat: -1 },
            ease: "none",
          },
          0.56,
        );
      [1.45, 3.65].forEach((time, i) => {
        scene
          .set(".fork" + (1 - i), { opacity: 1 }, time)
          .to(
            ".fork" + (1 - i),
            { strokeDashoffset: 0, duration: 0.36, ease: "power2.out" },
            time,
          )
          .to(".fork" + (1 - i), { opacity: 0.68, duration: 1.25 }, time + 1.1)
          .set(".stormGlow", { attr: { cx: i ? 300 : 1300 } }, time)
          .to(
            ".stormGlow",
            { opacity: 0.62, duration: 0.38, ease: "sine.inOut" },
            time,
          )
          .to(".stormGlow", { opacity: 0, duration: 1 }, time + 0.38);
      });
    }, app);
    return () => {
      tint.current = gsap.getProperty(
        app.querySelector(".stormTint"),
        "opacity",
      );
      ctx.revert();
    };
  }, [active, quiet]);
  return (
    <>
      <button
        ref={button}
        type="button"
        className="rainCharm"
        data-phase={phase}
        aria-label="Replay the thunderstorm"
        aria-disabled={phase !== "idle"}
        onClick={start}
      >
        <svg viewBox="0 0 86 62" aria-hidden="true">
          <defs>
            <linearGradient id="puff" x2="0" y2="1">
              <stop stopColor="#ffedf5" />
              <stop offset="1" stopColor="#ba9bd9" />
            </linearGradient>
          </defs>
          <path
            d="M19 41C-2 40 3 16 21 19C26 -3 56 -3 61 16C84 10 89 41 67 41Z"
            fill="url(#puff)"
            stroke="#975a82"
            strokeWidth="2"
          />
          <path
            d="M16 26Q18 23 25 24Q32 5 48 10"
            stroke="#fff6ed"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M44 25L33 43H42L38 55L55 35H46L51 25Z"
            fill="#ffdf8b"
            stroke="#bd7850"
            strokeLinejoin="round"
          />
          <path
            className="drops"
            d="M20 45q-9 12 0 12t0-12M66 45q-9 12 0 12t0-12"
            fill="#af9cd3"
            stroke="#fff1da"
          />
        </svg>
      </button>
      <Browncess
        cover
        calm={quiet}
        effects={effects}
        phase={phase}
        comfort={comfort}
      />
    </>
  );
}
