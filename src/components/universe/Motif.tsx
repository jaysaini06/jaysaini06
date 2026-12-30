const ring = (x: number, y: number, r = 5) => (
  <circle cx={x} cy={y} r={r} fill="#15131f" />
);
export default function Motif({ id }: { id: string }) {
  const steps = [0, 1, 2, 3, 4, 5];
  let art;
  switch (id) {
    case "augment":
      art = (
        <>
          <path d="M0 -30 27 15 -27 15Z M0 -30V0L27 15M0 0 -27 15" />
          {ring(0, -30)}
          {ring(-27, 15)}
          {ring(27, 15)}
          {ring(0, 0, 8)}
        </>
      );
      break;
    case "reservations":
      art = (
        <>
          {steps.map((i) => (
            <path
              key={i}
              d={`M-33 ${i * 10 - 25} Q-12 ${i * 10 - 25} 0 0 T33 ${25 - i * 10}`}
            />
          ))}
          {ring(0, 0)}
        </>
      );
      break;
    case "marketplace":
      art = (
        <>
          {steps.map((i) => (
            <g key={i} transform={`rotate(${i * 60})`}>
              <path d="M0 -29 25 14 -25 14Z" />
              {ring(0, -29, 4)}
            </g>
          ))}
        </>
      );
      break;
    case "HWC Engineering":
      art = (
        <>
          {[-18, 0, 18].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M-32 0H-10L0 -8H25" />
              {ring(25, -8, 4)}
              {ring(-32, 0, 3)}
            </g>
          ))}
        </>
      );
      break;
    case "data-ai-governance":
      art = (
        <>
          {steps.map((i) => (
            <path
              key={i}
              d="M0 -12 31 0 0 12 -31 0Z"
              transform={`translate(0 ${i * 7 - 18})`}
            />
          ))}
        </>
      );
      break;
    case "eternal":
      art = (
        <g stroke="#ffad79">
          {steps.map((i) => (
            <ellipse key={i} rx="13" ry="34" transform={`rotate(${i * 30})`} />
          ))}
        </g>
      );
      break;
    case "book0":
    case "book1":
      art = (
        <g transform={id === "book0" ? "rotate(-30)" : "rotate(30)"}>
          <ellipse rx="38" ry="13" />
          {ring(-14, 0, 15)}
          {ring(20, 0, 10)}
        </g>
      );
      break;
    case "space":
      art = (
        <g stroke="#8ecbff" transform="rotate(-30)">
          <circle r="21" />
          <ellipse rx="38" ry="9" />
          <ellipse rx="32" ry="5" />
          {ring(29, 5, 4)}
        </g>
      );
      break;
    case "portfolio":
      art = (
        <>
          {steps.map((i) => (
            <ellipse key={i} rx="33" ry="23" transform={`rotate(${30 * i})`} />
          ))}
          <path
            strokeWidth="3"
            d="M-7 -8V3Q-7 10 -14 6 M6 -5C5 -10 -3 -9 -3 -4C-3 1 6 -2 6 4C6 8 -1 9 -4 5 M10 6H13"
          />
        </>
      );
      break;
    case "Automacy AI":
      art = (
        <>
          {steps.map((i) => (
            <ellipse key={i} rx="30" ry="11" transform={`rotate(${30 * i})`} />
          ))}
        </>
      );
      break;
    default:
      art = (
        <>
          <circle r="24" strokeDasharray="2 5" />
          <path d="M0 -18 6 -5 18 0 6 5 0 18 -6 5 -18 0 -6 -5Z" />
        </>
      );
  }
  return (
    <svg
      className="cu-glyph"
      aria-hidden="true"
      viewBox="-44 -44 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.45"
    >
      {art}
    </svg>
  );
}
