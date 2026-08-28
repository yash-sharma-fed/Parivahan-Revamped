import type { Challan } from "@/lib/personas";

/**
 * A synthetic ANPR camera capture. Drawn rather than photographed so the frame can state
 * plainly what the camera claims to have seen: the plate it read, how sure it was, and
 * whether the geometry of the offence is actually visible. A low-confidence read is
 * blurred and its bounding box turns amber, which is the whole reason to look before paying.
 */
export function EvidenceFrame({ challan }: { challan: Challan }) {
  const { frame, plateRead, confidenceScore, cameraId, location, occurredAt } = challan;
  const low = challan.confidence === "low";
  const night = new Date(occurredAt).getHours() >= 18;
  const stamp = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "short", timeStyle: "medium", timeZone: "Asia/Kolkata", hour12: false,
  }).format(new Date(occurredAt)).replace(",", "");

  const sky = night ? ["#11203A", "#1D3050"] : ["#4A6B93", "#7C9BC0"];
  const road = night ? "#1A1F2B" : "#3A414E";

  return <figure className="m-0">
    <div className="relative overflow-hidden rounded-t border-b border-line bg-[#0B1220]">
      <svg viewBox="0 0 800 450" className="block w-full" role="img"
        aria-label={`Synthetic camera frame from ${cameraId} at ${location}. The camera read the plate as ${plateRead} with ${Math.round(confidenceScore * 100)} percent confidence.`}>
        <defs>
          <linearGradient id="ef-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} />
          </linearGradient>
          <linearGradient id="ef-road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={road} /><stop offset="100%" stopColor={night ? "#0E1219" : "#272C36"} />
          </linearGradient>
          <filter id="ef-blur"><feGaussianBlur stdDeviation="3.2" /></filter>
          <filter id="ef-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
            <feColorMatrix in="n" type="saturate" values="0" result="d" />
            <feComponentTransfer in="d" result="g"><feFuncA type="linear" slope="0.09" /></feComponentTransfer>
            <feComposite in="g" in2="SourceGraphic" operator="over" />
          </filter>
        </defs>

        <g filter="url(#ef-grain)">
          <rect width="800" height="250" fill="url(#ef-sky)" />
          <rect y="250" width="800" height="200" fill="url(#ef-road)" />

          {/* Roadside furniture keeps the frame legible as a street, not an abstraction. */}
          <rect x="60" y="150" width="8" height="105" fill={night ? "#0A0E16" : "#2A2F3A"} />
          <rect x="44" y="140" width="40" height="14" rx="3" fill={night ? "#141A26" : "#333945"} />
          <rect x="712" y="168" width="7" height="88" fill={night ? "#0A0E16" : "#2A2F3A"} />
          <circle cx="715" cy="160" r="13" fill={night ? "#1A2334" : "#39404D"} />
          {[110, 300, 500, 660].map((x) => <rect key={x} x={x} y={196} width={68} height={56} rx="2" fill={night ? "#151D2C" : "#42495A"} opacity="0.85" />)}
          {night && [124, 314, 514, 674].map((x) => <rect key={x} x={x} y={208} width={14} height={12} fill="#F2C572" opacity="0.55" />)}

          {/* Lane markings */}
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={20 + i * 140} y={378} width="72" height="7" fill="#C9D3E0" opacity="0.55" />)}
          <rect x="0" y="300" width="800" height="4" fill="#C9D3E0" opacity="0.28" />

          {/* Stop line: solid white, tinted red when the frame claims it was crossed */}
          {frame.crossedLine && <rect x="0" y="332" width="800" height="9" fill={challan.frame.signal === "red" ? "#E8564A" : "#EEF3F9"} opacity="0.9" />}

          <g filter={low ? "url(#ef-blur)" : undefined}>
            {/* Subject vehicle, positioned past the stop line when that is the offence */}
            <g transform={`translate(${frame.crossedLine ? 356 : 330}, ${frame.crossedLine ? 292 : 316})`}>
              <ellipse cx="46" cy="70" rx="52" ry="8" fill="#000" opacity="0.4" />
              <circle cx="14" cy="62" r="13" fill="#0A0D14" /><circle cx="14" cy="62" r="5" fill="#6B7688" />
              <circle cx="80" cy="62" r="13" fill="#0A0D14" /><circle cx="80" cy="62" r="5" fill="#6B7688" />
              <path d="M8 60 L28 34 L64 32 L86 58 Z" fill="#8CA0BE" />
              <path d="M30 34 L60 32 L66 18 L40 18 Z" fill="#B3C4DC" />
              <circle cx="49" cy="12" r="9" fill="#DCE6F2" />
              <rect x="34" y="60" width="30" height="13" rx="2" fill="#FFFFFF" stroke="#0B1220" strokeWidth="1.5" />
            </g>
            {/* Second vehicle for scale and realism */}
            <g transform="translate(600, 300)" opacity="0.55">
              <rect x="0" y="28" width="96" height="30" rx="7" fill="#1E2836" />
              <rect x="18" y="10" width="58" height="22" rx="6" fill="#26344A" />
              <circle cx="24" cy="60" r="10" fill="#0E121A" /><circle cx="74" cy="60" r="10" fill="#0E121A" />
            </g>
          </g>

          {/* Signal head, only when the offence turns on it */}
          {frame.signal === "red" && <g transform="translate(700, 96)">
            <rect x="-16" y="-8" width="32" height="76" rx="6" fill="#0D1117" />
            <circle cx="0" cy="10" r="10" fill="#E8564A" />
            <circle cx="0" cy="34" r="10" fill="#3A3226" />
            <circle cx="0" cy="58" r="10" fill="#26332A" />
          </g>}
        </g>

        {/* Plate bounding box: the actual claim under review */}
        <g>
          <rect
            x={frame.crossedLine ? 372 : 346} y={frame.crossedLine ? 344 : 368} width="66" height="26" rx="2"
            fill="none" stroke={low ? "#F0A93B" : "#3DD68C"} strokeWidth="2.5"
          />
          <rect
            x={frame.crossedLine ? 372 : 346} y={(frame.crossedLine ? 344 : 368) - 22} width={low ? 150 : 132} height="20" rx="2"
            fill={low ? "#F0A93B" : "#3DD68C"}
          />
          <text
            x={(frame.crossedLine ? 372 : 346) + 6} y={(frame.crossedLine ? 344 : 368) - 7}
            fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#0B1220"
          >{plateRead} {Math.round(confidenceScore * 100)}%</text>
        </g>

        {/* Radar readout for speed offences */}
        {typeof frame.speed === "number" && <g transform="translate(40, 300)">
          <rect width="150" height="66" rx="4" fill="#0B1220" opacity="0.86" stroke="#F0A93B" strokeWidth="1.5" />
          <text x="12" y="24" fontFamily="ui-monospace, monospace" fontSize="11" fill="#8FA3BE">RADAR</text>
          <text x="12" y="50" fontFamily="ui-monospace, monospace" fontSize="24" fontWeight="700" fill="#E8564A">{frame.speed} km/h</text>
          <text x="96" y="24" fontFamily="ui-monospace, monospace" fontSize="11" fill="#8FA3BE">LIMIT {frame.limit}</text>
        </g>}

        {/* Burned-in camera overlay */}
        <rect y="0" width="800" height="30" fill="#0B1220" opacity="0.72" />
        <text x="14" y="20" fontFamily="ui-monospace, monospace" fontSize="13" fill="#D7E2F0">CAM {cameraId}</text>
        <text x="786" y="20" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="13" fill="#D7E2F0">{stamp} IST</text>
        <rect y="420" width="800" height="30" fill="#0B1220" opacity="0.72" />
        <text x="14" y="440" fontFamily="ui-monospace, monospace" fontSize="12" fill="#8FA3BE">{location.toUpperCase()}</text>
        <text x="786" y="440" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="12" fill="#8FA3BE">SYNTHETIC EVIDENCE FRAME</text>
      </svg>
      <span className="pointer-events-none absolute left-3 top-9 rounded bg-black/70 px-2 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-white">
        Illustration, not a photograph
      </span>
    </div>
    <figcaption className="sr-only">
      Synthetic reconstruction of the camera evidence. No real photograph or vehicle is depicted.
    </figcaption>
  </figure>;
}
