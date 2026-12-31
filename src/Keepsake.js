import React from "react";
import { Portrait } from "./Browncess";
const views = {
  Telephone: (
    <>
      <path fill="#da4d66" d="M12 58L22 27H56L68 58Z" />
      <circle cx="40" cy="41" r="13" fill="#ffdebc" />
      <circle
        cx="40"
        cy="41"
        r="9"
        fill="none"
        stroke="#893946"
        strokeWidth="5"
        strokeDasharray="3 3"
      />
      <path d="M13 23C14 4 66 4 67 23L56 26L51 18H29L24 26Z" fill="#982d46" />
    </>
  ),
  Moon: (
    <path
      fill="#ffd557"
      d="M46 2A30 30 0 1 0 74 42Q29 53 46 2M60 4L64 15L75 20L64 24L60 35L56 24L46 20L56 15Z"
    />
  ),
  Bus: (
    <>
      <rect x="4" y="16" width="72" height="38" rx="9" fill="#f4ab46" />
      <path
        stroke="#ffead7"
        strokeWidth="13"
        strokeDasharray="12 4"
        d="M10 30H71"
      />
      <circle cx="20" cy="54" r="7" />
      <circle cx="61" cy="54" r="7" />
    </>
  ),
  Roblox: (
    <>
      <path
        fill="#9cb9ce"
        d="M5 56Q0 4 28 16H52Q80 4 75 56Q69 69 54 46H26Q11 69 5 56"
      />
      <path stroke="#43436b" strokeWidth="5" d="M15 31H33M24 22V40" />
      <circle cx="53" cy="35" r="4" fill="#fe8f7d" />
      <circle cx="63" cy="26" r="4" fill="#ffd265" />
    </>
  ),
  Birthday: (
    <>
      <path d="M39 5V40" stroke="#f6894c" strokeWidth="6" />
      <path d="M40 0Q24 16 40 17Q53 15 40 0" fill="#ffe877" />
      <rect x="10" y="27" width="60" height="32" rx="7" fill="#d06678" />
      <path
        d="M10 33H70"
        stroke="#ffeac6"
        strokeLinecap="round"
        strokeWidth="12"
        strokeDasharray="1 13"
      />
    </>
  ),
  Browncess: <g transform="translate(40 40) scale(.56)"><Portrait /></g>,
  Mountains: (
    <>
      <path fill="#569681" d="M0 59L31 4L48 30L57 17L80 59" />
      <path fill="#fff4de" d="M17 29L31 4L48 30L31 22" />
    </>
  ),
  Snacks: (
    <>
      <path
        fill="#fffdf5"
        stroke="#eab89b"
        d="M40 3C15 3 2 65 40 65S65 3 40 3Z"
      />
      <path
        fill="#f15a22"
        d="M16.5 39Q25 32 40 40T63.5 39C63 74 17 74 16.5 39Z"
      />
      <text
        x="40"
        y="31"
        fontSize="13"
        textAnchor="middle"
        fontWeight="bold"
        fill="#de381e"
      >
        Kinder
      </text>
      <text
        x="40"
        y="54"
        fontSize="14"
        textAnchor="middle"
        fontWeight="bold"
        fill="white"
      >
        JOY
      </text>
    </>
  ),
  "Music box": (
    <>
      <rect x="7" y="15" width="66" height="44" rx="5" fill="#f8a899" />
      <circle cx="40" cy="37" r="21" fill="#4e384e" />
      <circle cx="40" cy="37" r="7" fill="#fd9f90" />
      <path d="M64 20V41L50 49" stroke="#ffe098" strokeWidth="4" fill="none" />
    </>
  ),
  Classroom: (
    <>
      <rect
        x="6"
        y="7"
        width="68"
        height="45"
        rx="3"
        fill="#467c68"
        stroke="#eca968"
        strokeWidth="5"
      />
      <text x="40" y="36" textAnchor="middle" fill="white" fontSize="18">
        ABC
      </text>
    </>
  ),
  "A hug": <path fill="#e34368" d="M40 60C-34 6 27-6 40 18C53-6 114 6 40 60" />,
  Cinema: (
    <>
      <rect x="12" y="24" width="56" height="38" rx="5" fill="#5c475a" />
      <path d="M10 26L66 7M14 36H66" stroke="white" strokeWidth="10" />
      <path
        d="M10 26L66 7M14 36H66"
        stroke="#5c475a"
        strokeWidth="10"
        strokeDasharray="9 8"
      />
    </>
  ),
};
views.Tickets = views.Cinema;
export default function Keepsake({ name }) {
  return (
    <svg aria-hidden="true" className="prop" viewBox="0 0 80 70" fill="#57263f">
      {views[name] || (
        <>
          <rect
            x="18"
            y="5"
            width="46"
            height="57"
            rx="5"
            fill={name === "Notebook" ? "#56a197" : "#ad4866"}
          />
          <path
            stroke="#ffdc9d"
            fill="none"
            d="M24 9H60V55H24ZM35 22H51M32 27H54M32 32H54"
          />
          <path fill="#ffb6b3" d="M47 53H55V68L51 64L47 68Z" />
        </>
      )}
    </svg>
  );
}
