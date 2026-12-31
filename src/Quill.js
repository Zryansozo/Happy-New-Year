export default function Quill({ read }) {
  return (
    <button
      className="inkpot"
      aria-label="Open the first poem"
      onClick={() => read(0)}
    >
      <svg viewBox="0 0 370 310">
        <defs>
          <linearGradient id="nib">
            <stop stopColor="#ab513d" />
            <stop offset=".45" stopColor="#ffdb8c" />
            <stop offset="1" stopColor="#c27545" />
          </linearGradient>
          <linearGradient id="glass">
            <stop stopColor="#281e40" />
            <stop offset=".28" stopColor="#664576" />
            <stop offset=".7" stopColor="#45365f" />
            <stop offset="1" stopColor="#281731" />
          </linearGradient>
        </defs>
        <circle
          cx="181"
          cy="142"
          r="119"
          fill="#fbd8be"
          stroke="#cc8c5d"
          strokeDasharray="2 4"
          strokeWidth="2"
        />
        <circle
          cx="181"
          cy="142"
          r="110"
          fill="none"
          stroke="#fff5d5"
          strokeWidth="2"
        />
        <g transform="translate(48 132) scale(.47) rotate(-30)">
          <use href="#bloom" />
        </g>
        <ellipse
          cx="163"
          cy="274"
          rx="135"
          ry="14"
          fill="#ab5366"
          opacity=".17"
        />
        <g transform="rotate(-12 160 250)">
          <path d="M36 229L166 197L279 235L139 275Z" fill="#d59f7d" />
          <path d="M36 224L166 192L279 230L139 270Z" fill="#fffaf2" />
          <path
            d="M54 226L170 199M72 231L188 204M82 239L207 210"
            stroke="#c58d69"
            strokeDasharray="5 1 3 2 7 1"
            strokeWidth="2"
          />
        </g>
        <g className="plume">
          <path
            fill="#b33058"
            d="M168 197Q160 109 203 70L207 90L214 56Q261 8 324 8L298 59L268 71L290 73Q267 110 229 124L241 129Q187 145 168 197"
          />
          <path
            fill="#e97186"
            d="M168 197Q160 109 203 70L207 90L214 56Q261 8 324 8Q217 68 168 197"
          />
          <path
            d="M162 218Q199 92 316 13"
            stroke="#fce3ad"
            fill="none"
            strokeWidth="4"
          />
          <path
            d="M222 101L223 65M251 74L265 39M232 94L267 84M193 140L194 111"
            fill="none"
            stroke="#ffaaa1"
            strokeWidth="2"
          />
        </g>
        <path
          d="M131 171H184V199L210 221L206 265Q158 278 107 265L103 221L131 199Z"
          fill="url(#glass)"
          stroke="#472443"
          strokeWidth="3"
        />
        <rect x="121" y="165" width="72" height="19" rx="6" fill="url(#nib)" />
        <rect
          x="113"
          y="222"
          width="88"
          height="35"
          rx="9"
          fill="#fff2d4"
          stroke="#cb8c47"
          strokeWidth="3"
        />
        <text
          x="157"
          y="246"
          fill="#8e3756"
          textAnchor="middle"
          fontFamily="Caveat"
          fontSize="23"
        >
          Aryan
        </text>
        <g fill="#b7803a" fontSize="28">
          <text x="102" y="98">
            ✦
          </text>
          <text x="274" y="186">
            ✧
          </text>
          <text x="233" y="157">
            ✦
          </text>
        </g>
      </svg>
    </button>
  );
}
