import styles from "./Atlas.module.css";

export const prints = {
  rusttrail: ["#ff804d", "RUST / LOCAL COMPILER"],
  "arch-it": ["#89c7ff", "SYSTEM DESIGN / REQUESTS"],
  sharptrail: ["#b79bff", "C# / ROSLYN"],
  terra: ["#b8d76d", "GIS / PARCELS"],
};

function Gear({
  x,
  y,
  r,
  reverse = false,
}: {
  x: number;
  y: number;
  r: number;
  reverse?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 70})`}>
      <g
        className={styles.gear}
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d="M-6 -62 L-4 -76 H4 L6 -62Z"
            transform={`rotate(${15 * i})`}
          />
        ))}
        <circle r="64" fill="none" stroke="currentColor" strokeWidth="10" />
        <circle r="54" fill="none" stroke="currentColor" />
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={i} cx="45" r="5" transform={`rotate(${60 * i})`} />
        ))}
      </g>
    </g>
  );
}

function Requests() {
  return (
    <g>
      {[50, 102, 154].map((y, i) => (
        <g key={y}>
          <path
            d={`M40 102 H90 Q105 102 105 ${y} H260 Q275 ${y} 275 102 H320`}
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
          />
          <circle
            r="6"
            fill="#fff8d9"
            className={styles.packet}
            style={{
              offsetPath: `path("M40 102 H90 Q105 102 105 ${y} H260 Q275 ${y} 275 102 H320")`,
              animationDelay: -i * 0.76 + "s",
            }}
          />
          <rect x="156" y={y - 16} rx="4" width="54" height="32" />
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              cx={166 + 8 * n}
              cy={y}
              r="2.6"
              fill="#89c7ff"
              className={styles.light}
              style={{ animationDelay: -(n + i) * 0.32 + "s" }}
            />
          ))}
        </g>
      ))}
      <circle cx="40" cy="102" r="17" />
      <circle cx="320" cy="102" r="17" />
      <path
        stroke="#89c7ff"
        strokeWidth="2"
        d="M33 102h14m-6 -6 6 6-6 6M313 102l5 5 9-10"
        fill="none"
      />
    </g>
  );
}

function Parcels() {
  return (
    <g>
      <g transform="translate(180 102) scale(1 .54) rotate(45)">
        {Array.from({ length: 36 }, (_, i) => (
          <rect
            key={i}
            x={((i % 6) - 3) * 34}
            y={(Math.floor(i / 6) - 3) * 34}
            width="32"
            height="32"
            stroke="currentColor"
            fill={i % 7 === 1 ? "#47553b" : "none"}
            className={styles.plot}
            style={{
              animationDelay: -((i % 6) + Math.floor(i / 6)) * 0.31 + "s",
            }}
          />
        ))}
        <path
          d="M-102 -22Q-45 -42 -10 16T102 37"
          stroke="#fffada"
          strokeWidth="6"
          fill="none"
        />
      </g>
      <g className={styles.pin}>
        <path d="M180 102V58" stroke="currentColor" strokeWidth="2" />
        <circle cx="180" cy="53" r="10" />
        <circle cx="180" cy="53" r="4" fill="#fffada" />
      </g>
    </g>
  );
}

export default function Print({ id }: { id: keyof typeof prints }) {
  const [paper, label] = prints[id];
  return (
    <svg
      viewBox="0 0 360 204"
      className={styles.cover}
      aria-hidden="true"
      fill="currentColor"
      style={{ background: paper }}
    >
      <text x="13" y="19" fontFamily="monospace" fontSize="8" letterSpacing="1">
        {label}
      </text>
      {id === "rusttrail" && (
        <>
          <Gear x={32} y={158} r={70} reverse />
          <Gear x={163} y={102} r={73} />
          <Gear x={302} y={71} r={70} reverse />
          <text
            x="163"
            y="123"
            fontFamily="Georgia,serif"
            textAnchor="middle"
            fontWeight="bold"
            fontSize="61"
          >
            R
          </text>
          <path
            d="M288 70h28m-14 -14v28M17 157h30"
            stroke="currentColor"
            strokeWidth="6"
          />
        </>
      )}
      {id === "arch-it" && <Requests />}
      {id === "sharptrail" && (
        <>
          {Array.from({ length: 25 }, (_, i) => (
            <path
              key={i}
              d={`M-20 104 C65 ${i * 6 - 80} 90 ${300 - i * 6} 180 104 S285 ${i * 9 + 35} 380 104`}
              stroke="currentColor"
              fill="none"
              className={styles.wave}
              style={{ animationDelay: -i * 0.09 + "s" }}
            />
          ))}
          <circle cx="180" cy="104" r="36" />
          <text
            x="180"
            y="116"
            textAnchor="middle"
            fontWeight="bold"
            fill="#e8dcff"
            fontSize="34"
          >
            C#
          </text>
        </>
      )}
      {id === "terra" && <Parcels />}
    </svg>
  );
}
