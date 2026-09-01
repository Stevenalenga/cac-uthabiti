const countries = [
  { name: "Ghana", cx: 48, cy: 108 },
  { name: "Ethiopia", cx: 158, cy: 96 },
  { name: "Uganda", cx: 142, cy: 118 },
  { name: "Kenya", cx: 152, cy: 128 },
  { name: "Malawi", cx: 138, cy: 158 },
];

export default function AfricaMap() {
  return (
    <svg
      viewBox="0 0 220 240"
      role="img"
      aria-label="Abstract map of Africa with connection points across Ghana, Ethiopia, Uganda, Kenya and Malawi"
      className="h-auto w-full max-w-md"
    >
      <defs>
        <linearGradient id="africaFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e54c32" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#e54c32" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      <path
        d="M108 18
           C122 16 136 26 142 38
           C154 34 168 44 170 58
           C176 70 174 86 166 96
           C176 108 178 126 168 138
           C164 152 156 168 146 180
           C136 196 118 210 98 212
           C80 214 66 200 62 184
           C50 176 34 164 30 148
           C22 132 24 112 34 100
           C24 86 26 68 38 58
           C48 44 64 40 78 46
           C86 32 96 20 108 18 Z"
        fill="url(#africaFill)"
        stroke="#e54c32"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <path
        d="M48 108 C78 96, 118 104, 152 128"
        fill="none"
        stroke="#e54c32"
        strokeWidth="1"
        strokeDasharray="4 5"
        opacity="0.55"
      />
      <path
        d="M158 96 C152 108, 148 118, 152 128"
        fill="none"
        stroke="#e54c32"
        strokeWidth="1"
        strokeDasharray="4 5"
        opacity="0.55"
      />
      <path
        d="M142 118 C140 136, 138 148, 138 158"
        fill="none"
        stroke="#e54c32"
        strokeWidth="1"
        strokeDasharray="4 5"
        opacity="0.55"
      />

      {countries.map((country) => (
        <g key={country.name}>
          <circle
            cx={country.cx}
            cy={country.cy}
            r="7"
            fill="#e54c32"
            opacity="0.2"
            className="motion-safe:animate-pulse"
          />
          <circle cx={country.cx} cy={country.cy} r="3.5" fill="#e54c32" />
        </g>
      ))}
    </svg>
  );
}
