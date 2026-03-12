"use client";

export default function FlaskIcon({ size = 32 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="relative">
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Animated liquid gradient */}
          <linearGradient id="flask-liquid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)">
              <animate
                attributeName="stop-color"
                values="var(--accent);var(--accent-secondary);var(--accent)"
                dur="4s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="var(--accent-secondary)">
              <animate
                attributeName="stop-color"
                values="var(--accent-secondary);var(--accent);var(--accent-secondary)"
                dur="4s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>

          {/* Glass reflection gradient */}
          <linearGradient id="flask-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.08" />
            <stop offset="50%" stopColor="var(--ink)" stopOpacity="0.02" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.06" />
          </linearGradient>

          {/* Clip for liquid inside flask body */}
          <clipPath id="flask-body-clip">
            <path d="M38 38 L38 8 L62 8 L62 38 L78 72 Q82 80 76 86 Q72 90 64 90 L36 90 Q28 90 24 86 Q18 80 22 72 Z" />
          </clipPath>
        </defs>

        {/* Flask glass body — outline */}
        <path
          d="M38 38 L38 8 L62 8 L62 38 L78 72 Q82 80 76 86 Q72 90 64 90 L36 90 Q28 90 24 86 Q18 80 22 72 Z"
          stroke="var(--ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="url(#flask-glass)"
        />

        {/* Neck ring */}
        <path
          d="M35 8 L65 8"
          stroke="var(--ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M36 4 L64 4"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M35 4 L35 8"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M65 4 L65 8"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Liquid — clipped to flask shape */}
        <g clipPath="url(#flask-body-clip)">
          {/* Liquid body */}
          <rect x="16" y="48" width="68" height="50" fill="url(#flask-liquid)" opacity="0.85">
            <animate
              attributeName="y"
              values="48;45;48;51;48"
              dur="3s"
              repeatCount="indefinite"
            />
          </rect>

          {/* Liquid wave surface */}
          <path
            d="M16 50 Q30 44 42 50 Q54 56 68 50 Q80 44 84 50 L84 52 Q68 46 56 52 Q44 58 30 52 Q18 46 16 52 Z"
            fill="url(#flask-liquid)"
            opacity="0.6"
          >
            <animate
              attributeName="d"
              values="M16 50 Q30 44 42 50 Q54 56 68 50 Q80 44 84 50 L84 52 Q68 46 56 52 Q44 58 30 52 Q18 46 16 52 Z;M16 50 Q30 56 42 50 Q54 44 68 50 Q80 56 84 50 L84 52 Q68 58 56 52 Q44 46 30 52 Q18 58 16 52 Z;M16 50 Q30 44 42 50 Q54 56 68 50 Q80 44 84 50 L84 52 Q68 46 56 52 Q44 58 30 52 Q18 46 16 52 Z"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>

          {/* Bubble 1 */}
          <circle cx="40" cy="75" r="2.5" fill="white" opacity="0.5">
            <animate
              attributeName="cy"
              values="78;52;78"
              dur="2.8s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.5;0.8;0.5;0"
              dur="2.8s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values="40;43;40"
              dur="2.8s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Bubble 2 */}
          <circle cx="55" cy="70" r="1.8" fill="white" opacity="0.4">
            <animate
              attributeName="cy"
              values="82;50;82"
              dur="3.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;0.7;0.3;0"
              dur="3.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values="55;52;55"
              dur="3.5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Bubble 3 */}
          <circle cx="48" cy="80" r="1.5" fill="white" opacity="0.3">
            <animate
              attributeName="cy"
              values="85;55;85"
              dur="4.2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.3;0.6;0.2;0"
              dur="4.2s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Glass highlight / reflection */}
        <path
          d="M40 40 L30 65 Q28 70 30 72 L30 65 L40 40 Z"
          fill="white"
          opacity="0.15"
        />
      </svg>
    </div>
  );
}
