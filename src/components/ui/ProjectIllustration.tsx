"use client";

/* ─────────────────────────────────────────────────────────────
   ProjectIllustration
   One SVG "mockup" per project, designed to look like a real
   product screenshot / data visualisation.
   ───────────────────────────────────────────────────────────── */

type IllustrationId =
  | "ml-serving"
  | "retraining-pipeline"
  | "document-ai"
  | "rag-system"
  | "computer-vision"
  | "drift-monitor";

interface Props {
  id: IllustrationId | string;
}

export default function ProjectIllustration({ id }: Props) {
  const illustrations: Record<string, React.ReactNode> = {
    "ml-serving": <MlServingIllustration />,
    "retraining-pipeline": <RetrainingPipelineIllustration />,
    "document-ai": <DocumentAiIllustration />,
    "rag-system": <RagSystemIllustration />,
    "computer-vision": <ComputerVisionIllustration />,
    "drift-monitor": <DriftMonitorIllustration />,
  };

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-2xl bg-[#060818]">
      {illustrations[id] ?? <FallbackIllustration />}
    </div>
  );
}

/* ── 1. ML Serving Platform — latency dashboard ────────────── */
function MlServingIllustration() {
  const bars = [62, 78, 55, 90, 72, 88, 65, 95, 80, 70, 85, 92];
  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ms-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="ms-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d0820" />
          <stop offset="100%" stopColor="#060c18" />
        </linearGradient>
      </defs>
      <rect width="320" height="176" fill="url(#ms-bg)" />

      {/* Grid lines */}
      {[40, 80, 120, 160].map(y => (
        <line key={y} x1="32" y1={y} x2="300" y2={y} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
      ))}

      {/* Bars */}
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            x={36 + i * 22} y={160 - h} width="14" height={h}
            fill="url(#ms-bar)" rx="3" opacity="0.85"
          />
        </g>
      ))}

      {/* Top metrics row */}
      <rect x="20" y="8" width="72" height="22" rx="6" fill="#a855f7" fillOpacity="0.12" />
      <text x="56" y="23" textAnchor="middle" fill="#a855f7" fontSize="9" fontFamily="monospace">P99: 94ms</text>

      <rect x="100" y="8" width="72" height="22" rx="6" fill="#06b6d4" fillOpacity="0.12" />
      <text x="136" y="23" textAnchor="middle" fill="#06b6d4" fontSize="9" fontFamily="monospace">RPS: 11.4K</text>

      <rect x="180" y="8" width="72" height="22" rx="6" fill="#4ade80" fillOpacity="0.12" />
      <text x="216" y="23" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">ERR: 0.01%</text>

      {/* Pulse dot */}
      <circle cx="280" cy="19" r="5" fill="#4ade80" opacity="0.8" />
      <circle cx="280" cy="19" r="9" fill="#4ade80" fillOpacity="0.15" />
      <text x="292" y="23" fill="#4ade80" fontSize="8" fontFamily="monospace">LIVE</text>
    </svg>
  );
}

/* ── 2. Model Retraining Pipeline — DAG flow ───────────────── */
function RetrainingPipelineIllustration() {
  const nodes = [
    { x: 40,  y: 88, label: "Data\nIngest",  color: "#a855f7" },
    { x: 110, y: 48, label: "Validate",      color: "#06b6d4" },
    { x: 110, y: 128, label: "Drift\nCheck", color: "#f43f5e" },
    { x: 190, y: 88, label: "Train",         color: "#a855f7" },
    { x: 260, y: 88, label: "Deploy",        color: "#4ade80" },
  ];
  const edges = [
    [0, 1], [0, 2], [1, 3], [2, 3], [3, 4],
  ];
  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0c0820" />
          <stop offset="100%" stopColor="#060c18" />
        </linearGradient>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#475569" />
        </marker>
      </defs>
      <rect width="320" height="176" fill="url(#rp-bg)" />

      {/* Edges */}
      {edges.map(([a, b], i) => (
        <line key={i}
          x1={nodes[a].x + 28} y1={nodes[a].y}
          x2={nodes[b].x - 28} y2={nodes[b].y}
          stroke="#334155" strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
      ))}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x},${n.y})`}>
          <rect x="-28" y="-20" width="56" height="40" rx="8"
            fill={n.color} fillOpacity="0.12"
            stroke={n.color} strokeOpacity="0.5" strokeWidth="1" />
          {n.label.split("\n").map((line, li) => (
            <text key={li} x="0" y={li === 0 && n.label.includes("\n") ? -4 : li === 1 ? 10 : 4}
              textAnchor="middle" fill={n.color} fontSize="8" fontFamily="monospace">
              {line}
            </text>
          ))}
        </g>
      ))}

      {/* Status badge */}
      <rect x="220" y="8" width="88" height="20" rx="5" fill="#4ade80" fillOpacity="0.1" />
      <circle cx="232" cy="18" r="4" fill="#4ade80" />
      <text x="242" y="22" fill="#4ade80" fontSize="8" fontFamily="monospace">Auto-promoted</text>
    </svg>
  );
}

/* ── 3. Document AI — extraction overlay ──────────────────── */
function DocumentAiIllustration() {
  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="da-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#08101e" />
          <stop offset="100%" stopColor="#060818" />
        </linearGradient>
      </defs>
      <rect width="320" height="176" fill="url(#da-bg)" />

      {/* Document */}
      <rect x="24" y="20" width="140" height="136" rx="6"
        fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
      {/* Text lines */}
      {[36, 50, 64, 78, 92, 106, 120, 134, 148].map((y, i) => (
        <rect key={y} x="36" y={y} width={i % 3 === 2 ? 70 : 116} height="6" rx="2"
          fill="#1e293b" />
      ))}

      {/* Highlight boxes with labels */}
      <rect x="36" y="48" width="96" height="10" rx="2"
        fill="#a855f7" fillOpacity="0.25" stroke="#a855f7" strokeOpacity="0.6" strokeWidth="1" />
      <rect x="36" y="76" width="76" height="10" rx="2"
        fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeOpacity="0.6" strokeWidth="1" />
      <rect x="36" y="104" width="56" height="10" rx="2"
        fill="#f43f5e" fillOpacity="0.25" stroke="#f43f5e" strokeOpacity="0.6" strokeWidth="1" />

      {/* Arrows to extracted fields */}
      <line x1="133" y1="53" x2="180" y2="53" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="113" y1="81" x2="180" y2="75" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="93"  y1="109" x2="180" y2="100" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,2" />

      {/* Extracted field boxes */}
      <rect x="180" y="44" width="108" height="18" rx="4"
        fill="#a855f7" fillOpacity="0.1" stroke="#a855f7" strokeOpacity="0.4" strokeWidth="1" />
      <text x="188" y="57" fill="#a855f7" fontSize="8" fontFamily="monospace">Company: Acme Corp</text>

      <rect x="180" y="68" width="108" height="18" rx="4"
        fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeOpacity="0.4" strokeWidth="1" />
      <text x="188" y="81" fill="#06b6d4" fontSize="8" fontFamily="monospace">Amount: $48,200</text>

      <rect x="180" y="92" width="108" height="18" rx="4"
        fill="#f43f5e" fillOpacity="0.1" stroke="#f43f5e" strokeOpacity="0.4" strokeWidth="1" />
      <text x="188" y="105" fill="#f43f5e" fontSize="8" fontFamily="monospace">Date: 2024-03-15</text>

      {/* Accuracy badge */}
      <rect x="180" y="140" width="108" height="20" rx="5"
        fill="#4ade80" fillOpacity="0.1" />
      <text x="234" y="154" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">95.4% accuracy</text>
    </svg>
  );
}

/* ── 4. RAG System — chat + knowledge graph ───────────────── */
function RagSystemIllustration() {
  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rag-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a0818" />
          <stop offset="100%" stopColor="#060c1a" />
        </linearGradient>
      </defs>
      <rect width="320" height="176" fill="url(#rag-bg)" />

      {/* Chat panel */}
      <rect x="16" y="16" width="150" height="144" rx="8"
        fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
      <text x="91" y="32" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="monospace">ENTERPRISE CHAT</text>
      <line x1="16" y1="38" x2="166" y2="38" stroke="#1e293b" strokeWidth="1" />

      {/* User message */}
      <rect x="60" y="46" width="96" height="22" rx="6"
        fill="#1e293b" />
      <text x="108" y="60" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">What are Q3 targets?</text>

      {/* AI response */}
      <rect x="24" y="76" width="108" height="36" rx="6"
        fill="#a855f7" fillOpacity="0.12" stroke="#a855f7" strokeOpacity="0.3" strokeWidth="1" />
      <text x="78" y="90" textAnchor="middle" fill="#c4b5fd" fontSize="7" fontFamily="monospace">Based on [doc-47] the</text>
      <text x="78" y="101" textAnchor="middle" fill="#c4b5fd" fontSize="7" fontFamily="monospace">Q3 revenue target is</text>
      <text x="78" y="112" textAnchor="middle" fill="#4ade80" fontSize="7" fontFamily="monospace">$2.4M ↑ 18% YoY</text>

      {/* Source citation */}
      <rect x="24" y="120" width="72" height="14" rx="4"
        fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeOpacity="0.4" strokeWidth="1" />
      <text x="60" y="130" textAnchor="middle" fill="#06b6d4" fontSize="7" fontFamily="monospace">📄 doc-47.pdf</text>

      {/* Vector DB panel */}
      <rect x="178" y="16" width="126" height="144" rx="8"
        fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
      <text x="241" y="32" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="monospace">VECTOR STORE</text>
      <line x1="178" y1="38" x2="304" y2="38" stroke="#1e293b" strokeWidth="1" />

      {/* Vector nodes */}
      {[
        { cx: 220, cy: 68,  r: 10, c: "#a855f7", op: 0.8 },
        { cx: 265, cy: 58,  r: 8,  c: "#06b6d4", op: 0.7 },
        { cx: 248, cy: 100, r: 12, c: "#a855f7", op: 0.9 },
        { cx: 200, cy: 110, r: 7,  c: "#f43f5e", op: 0.6 },
        { cx: 280, cy: 110, r: 9,  c: "#06b6d4", op: 0.7 },
        { cx: 235, cy: 140, r: 8,  c: "#a855f7", op: 0.5 },
        { cx: 270, cy: 145, r: 6,  c: "#4ade80", op: 0.6 },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.cx} cy={n.cy} r={n.r + 4} fill={n.c} fillOpacity="0.05" />
          <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.c} fillOpacity={n.op * 0.25}
            stroke={n.c} strokeOpacity={n.op * 0.6} strokeWidth="1" />
        </g>
      ))}
      {/* Connections between nodes */}
      {[[220,68,265,58],[265,58,248,100],[220,68,248,100],[248,100,200,110],[248,100,280,110],[248,100,235,140]].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#a855f7" strokeOpacity="0.15" strokeWidth="1" />
      ))}

      {/* Retrieval arrow */}
      <line x1="166" y1="88" x2="178" y2="88" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#arrow)" />
    </svg>
  );
}

/* ── 5. Computer Vision — bounding boxes ─────────────────── */
function ComputerVisionIllustration() {
  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#080c18" />
          <stop offset="100%" stopColor="#060a14" />
        </linearGradient>
      </defs>
      <rect width="320" height="176" fill="url(#cv-bg)" />

      {/* Camera frame */}
      <rect x="16" y="16" width="200" height="144" rx="6"
        fill="#0a0f1e" stroke="#1e293b" strokeWidth="1" />

      {/* Simulated scene — assembly line shapes */}
      <rect x="30" y="80" width="172" height="50" rx="3" fill="#0f172a" />
      {/* Conveyor items */}
      <rect x="40"  y="88" width="30" height="30" rx="4" fill="#1e293b" />
      <rect x="90"  y="88" width="30" height="30" rx="4" fill="#1e293b" />
      <rect x="140" y="88" width="30" height="30" rx="4" fill="#1e293b" />

      {/* Detection box — OK */}
      <rect x="38" y="86" width="34" height="34" rx="2"
        fill="none" stroke="#4ade80" strokeWidth="1.5" />
      <rect x="38" y="75" width="34" height="10" rx="2" fill="#4ade80" />
      <text x="55" y="83" textAnchor="middle" fill="#030014" fontSize="7" fontWeight="bold" fontFamily="monospace">OK 98%</text>

      {/* Detection box — DEFECT */}
      <rect x="88" y="86" width="34" height="34" rx="2"
        fill="none" stroke="#f43f5e" strokeWidth="1.5" />
      <rect x="88" y="75" width="44" height="10" rx="2" fill="#f43f5e" />
      <text x="110" y="83" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold" fontFamily="monospace">DEF 94%</text>

      {/* Detection box — OK */}
      <rect x="138" y="86" width="34" height="34" rx="2"
        fill="none" stroke="#4ade80" strokeWidth="1.5" />
      <rect x="138" y="75" width="34" height="10" rx="2" fill="#4ade80" />
      <text x="155" y="83" textAnchor="middle" fill="#030014" fontSize="7" fontWeight="bold" fontFamily="monospace">OK 99%</text>

      {/* FPS / resolution */}
      <text x="24" y="30" fill="#06b6d4" fontSize="8" fontFamily="monospace">1920×1080 · 30fps</text>
      <circle cx="192" cy="26" r="5" fill="#f43f5e" opacity="0.9" />
      <text x="182" y="30" fill="#f43f5e" fontSize="7" fontFamily="monospace" textAnchor="end">REC</text>

      {/* Stats panel */}
      <rect x="224" y="16" width="80" height="144" rx="6"
        fill="#0a0f1e" stroke="#1e293b" strokeWidth="1" />
      <text x="264" y="32" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="monospace">STATS</text>
      <line x1="224" y1="38" x2="304" y2="38" stroke="#1e293b" strokeWidth="1" />

      {[
        { label: "Processed", value: "14,382", color: "#94a3b8" },
        { label: "Passed",    value: "14,095", color: "#4ade80" },
        { label: "Defects",   value: "287",    color: "#f43f5e" },
        { label: "FP Rate",   value: "1.8%",   color: "#a855f7" },
      ].map((s, i) => (
        <g key={i} transform={`translate(0, ${i * 28})`}>
          <text x="264" y="54" textAnchor="middle" fill={s.color} fontSize="7.5" fontFamily="monospace">{s.value}</text>
          <text x="264" y="65" textAnchor="middle" fill="#334155" fontSize="7" fontFamily="monospace">{s.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── 6. Drift Monitor — time-series alert chart ──────────── */
function DriftMonitorIllustration() {
  // Simulate a drift time-series: stable → drifting → alert
  const points = [12,14,11,13,12,14,13,15,18,22,28,35,42,50,55].map(
    (v, i) => ({ x: 20 + i * 19, y: 140 - v * 1.6 })
  );
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox="0 0 320 176" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#080c18" />
          <stop offset="100%" stopColor="#060a14" />
        </linearGradient>
        <linearGradient id="dm-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
        <linearGradient id="dm-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="320" height="176" fill="url(#dm-bg)" />

      {/* Grid */}
      {[60, 90, 120].map(y => (
        <line key={y} x1="16" y1={y} x2="304" y2={y}
          stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1" />
      ))}

      {/* Threshold line */}
      <line x1="16" y1="96" x2="304" y2="96"
        stroke="#f59e0b" strokeWidth="1" strokeDasharray="6,3" strokeOpacity="0.6" />
      <text x="270" y="93" fill="#f59e0b" fontSize="8" fontFamily="monospace">threshold</text>

      {/* Alert zone fill */}
      <path d={`${pathD} L${points[points.length-1].x},176 L${points[0].x},176 Z`}
        fill="url(#dm-fill)" />

      {/* Main line */}
      <path d={pathD} fill="none" stroke="url(#dm-line)" strokeWidth="2" strokeLinejoin="round" />

      {/* Data points */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3"
          fill={p.y < 96 ? "#f43f5e" : p.y < 115 ? "#f59e0b" : "#4ade80"}
          opacity={i > 9 ? 1 : 0.5} />
      ))}

      {/* Alert badge */}
      <rect x="192" y="38" width="112" height="36" rx="6"
        fill="#f43f5e" fillOpacity="0.1" stroke="#f43f5e" strokeOpacity="0.4" strokeWidth="1" />
      <text x="248" y="54" textAnchor="middle" fill="#f43f5e" fontSize="9" fontFamily="monospace">⚠ DRIFT DETECTED</text>
      <text x="248" y="67" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">PSI score: 0.24</text>

      {/* Model labels */}
      <text x="20" y="156" fill="#a855f7" fontSize="8" fontFamily="monospace">model-v3.2</text>
      <rect x="16" y="162" width="88" height="4" rx="2" fill="#334155" />
      <rect x="16" y="162" width="36" height="4" rx="2"
        fill="url(#dm-line)" />

      {/* Metrics */}
      <text x="192" y="156" fill="#4ade80" fontSize="8" fontFamily="monospace">Stable: 9d</text>
      <text x="248" y="156" fill="#f43f5e" fontSize="8" fontFamily="monospace">Drift: +5d</text>
    </svg>
  );
}

function FallbackIllustration() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <span className="text-sm font-mono" style={{ color: "var(--text-label)" }}>[ visual ]</span>
    </div>
  );
}
