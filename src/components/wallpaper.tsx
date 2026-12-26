const range = (length: number) => Array.from({ length }, (_, i) => i);

const PETALS = 12;

/** Every drawing is in the page and CSS shows the chosen one, so it never flashes. */
export function Wallpaper() {
  return (
    <svg
      className="wallpaper"
      viewBox="-500 -500 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g data-drawing="spirograph">
        {range(44).map((i) => (
          <ellipse
            key={i}
            rx={470 - i * 3}
            ry={150 + i * 3}
            transform={`rotate(${(i * 180) / 44})`}
          />
        ))}
      </g>
      <g data-drawing="rose">
        {range(PETALS).map((petal) => (
          <g key={petal} transform={`rotate(${(petal * 360) / PETALS})`}>
            {range(8).map((i) => (
              <ellipse key={i} cy={-250} rx={30 + i * 17} ry={250 - i * 14} />
            ))}
          </g>
        ))}
      </g>
      <g data-drawing="ripple">
        {[-170, 170].map((x) => (
          <g key={x}>
            {range(34).map((i) => (
              <circle key={i} cx={x} r={12 + i * 18} />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
