import React from 'react'

/**
 * Brand-free, custom visual thumbnails for each AI prototype.
 * Uses generic concept silhouettes and clean UI wireframes so zero
 * proprietary company or vehicle brand IP is ever shown.
 */
export default function PrototypeVisual({ type, videoUrl, showControls = false }) {
  if (videoUrl) {
    return (
      <div className={`relative ${showControls ? 'h-64 sm:h-80' : 'h-44'} w-full overflow-hidden rounded-xl bg-slate-950 border border-indigo-500/30`}>
        <video
          key={videoUrl}
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          controls={showControls}
          className="h-full w-full object-cover"
        />
        {!showControls && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent px-3 py-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE AI VIDEO DEMO
            </span>
            <span className="font-mono text-[9px] text-slate-300">Generic Concept</span>
          </div>
        )}
      </div>
    )
  }

  switch (type) {
    case 'prd-agent':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-3.5 border border-indigo-500/25 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              NOTES → PRD → JIRA BACKLOG
            </span>
            <span className="font-mono text-[9px] text-slate-400">Automated Pipeline</span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-stretch my-auto">
            {/* Step 1: Meeting Notes */}
            <div className="rounded-lg bg-slate-900/90 border border-slate-700/70 p-2 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-amber-300">1. Meeting Notes</span>
              <div className="space-y-1 my-1.5">
                <div className="h-1.5 w-full rounded bg-slate-700 animate-pulse" />
                <div className="h-1.5 w-4/5 rounded bg-slate-700 animate-pulse" />
                <div className="h-1.5 w-3/4 rounded bg-slate-700" />
              </div>
              <span className="text-[8px] font-mono text-slate-400">Minutes &amp; Actions</span>
            </div>

            {/* Step 2: Structured PRD */}
            <div className="rounded-lg bg-indigo-950/70 border border-indigo-400/40 p-2 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-indigo-300">2. Visual PRD</span>
              <div className="space-y-1 my-1.5">
                <div className="h-1.5 w-3/4 rounded bg-indigo-400/80" />
                <div className="h-1.5 w-full rounded bg-indigo-400/35" />
                <div className="h-1.5 w-5/6 rounded bg-indigo-400/35" />
              </div>
              <span className="text-[8px] font-mono text-indigo-200">Goals · Flows · KPIs</span>
            </div>

            {/* Step 3: Jira Hierarchy */}
            <div className="rounded-lg bg-emerald-950/40 border border-emerald-400/35 p-2 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-emerald-300">3. Jira Backlog</span>
              <div className="space-y-1 my-1">
                <div className="px-1.5 py-0.5 rounded bg-violet-500/25 border border-violet-400/40 text-[8px] font-mono text-violet-200">
                  Initiative
                </div>
                <div className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/40 text-[8px] font-mono text-cyan-200">
                  Features
                </div>
                <div className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[8px] font-mono text-emerald-200">
                  User Stories
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'meeting-agent':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 p-4 border border-emerald-500/20">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Labeled AI Delegate
            </span>
            <span className="font-mono text-[10px] text-slate-400">Live / Dry-Run</span>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 text-[10px] text-slate-300 w-4/5">
              &ldquo;What is our target launch readiness date?&rdquo;
            </div>
            <div className="ml-auto rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-3 py-1.5 text-[10px] text-emerald-100 w-5/6">
              <span className="font-mono text-[9px] text-emerald-300 block mb-0.5">AI Delegate (Grounded in Docs)</span>
              &ldquo;Q3 milestone — all compliance gates verified.&rdquo;
            </div>
          </div>
        </div>
      )

    case 'mission-control':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950 p-4 border border-violet-500/20">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] text-violet-300">RELEASE MISSION CONTROL</span>
            <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-[9px] font-mono text-violet-200">3 Active Tracks</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            {['Track A', 'Track B', 'Track C'].map((track, idx) => (
              <div key={track} className="rounded-lg bg-slate-900/90 border border-slate-700/60 p-2">
                <div className="text-[9px] font-mono text-slate-400">{track}</div>
                <div className="text-sm font-bold text-white mt-0.5">{[94, 88, 100][idx]}%</div>
                <div className="mt-1.5 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-indigo-400"
                    style={{ width: `${[94, 88, 100][idx]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="h-6 rounded-md bg-slate-900/70 border border-slate-800 px-2.5 flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>Executive Storytelling</span>
            <span className="text-emerald-400">● Ready</span>
          </div>
        </div>
      )

    case 'studio-360':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-950 p-4 border border-cyan-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-cyan-300">360° AI TURNTABLE · 12 ANGLES</span>
            <span className="font-mono text-[9px] text-slate-400">USD → 3D</span>
          </div>
          {/* Generic concept coupe silhouette + 360 orbit ring */}
          <svg viewBox="0 0 260 95" className="w-full h-24" fill="none">
            <ellipse cx="130" cy="74" rx="102" ry="14" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
            <path
              d="M48 64 C52 50, 78 44, 102 34 C122 26, 152 26, 174 36 C192 44, 208 48, 214 58 L216 66 L46 66 Z"
              fill="rgba(99,102,241,0.22)"
              stroke="rgba(165,180,252,0.85)"
              strokeWidth="1.8"
            />
            <circle cx="82" cy="66" r="10" fill="#0f172a" stroke="#67e8f9" strokeWidth="2" />
            <circle cx="182" cy="66" r="10" fill="#0f172a" stroke="#67e8f9" strokeWidth="2" />
            <text x="130" y="91" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              GENERIC CONCEPT MODEL · DRAG 360°
            </text>
          </svg>
        </div>
      )

    case 'env-composer':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-950 p-4 border border-amber-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-amber-300">AI SEGMENTATION + SCENE</span>
            <span className="font-mono text-[9px] text-slate-400">100% In-Browser</span>
          </div>
          <svg viewBox="0 0 260 90" className="w-full h-24" fill="none">
            <path d="M10 62 L65 26 L115 54 L165 20 L250 62 Z" fill="rgba(251,191,36,0.1)" stroke="rgba(251,191,36,0.35)" strokeWidth="1.2" />
            <ellipse cx="130" cy="70" rx="74" ry="7" fill="rgba(0,0,0,0.55)" />
            <path
              d="M66 64 C72 52, 92 46, 114 40 C134 36, 158 38, 176 48 C188 54, 196 58, 198 65 L64 65 Z"
              fill="rgba(248,250,252,0.14)"
              stroke="#fde68a"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
            <text x="130" y="85" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
              AUTO SHADOWS + PAINTED REFLECTIONS
            </text>
          </svg>
        </div>
      )

    case 'cubemap-360':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 p-4 border border-sky-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-sky-300">6-FACE CUBEMAP AGENT</span>
            <span className="font-mono text-[9px] text-slate-400">Vision LLM</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 w-44 mx-auto my-auto">
            <div />
            <div className="h-7 rounded bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-[8px] font-mono text-sky-200">TOP</div>
            <div />
            <div />
            {['LEFT', 'FRONT', 'RIGHT', 'BACK'].map((face) => (
              <div key={face} className="h-7 rounded bg-indigo-500/25 border border-indigo-400/50 flex items-center justify-center text-[8px] font-mono text-indigo-100">
                {face}
              </div>
            ))}
            <div />
            <div className="h-7 rounded bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-[8px] font-mono text-sky-200">BTM</div>
            <div />
            <div />
          </div>
        </div>
      )

    case 'image-qa':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-teal-950 via-slate-900 to-slate-950 p-4 border border-teal-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-teal-300">VISUAL QA & AUTO-GRADE</span>
            <span className="px-1.5 py-0.5 rounded bg-teal-500/20 text-[9px] font-mono text-teal-200">98/100 PASS</span>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Exposure & Lighting', pct: 96 },
              { label: 'Color & White Balance', pct: 92 },
              { label: 'Sharpness & Framing', pct: 99 },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                  <span>{m.label}</span>
                  <span className="text-teal-300">{m.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400" style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'web-ar':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-fuchsia-950/80 via-slate-900 to-slate-950 p-4 border border-fuchsia-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-fuchsia-300">WEB AR · ZERO INSTALL</span>
            <span className="font-mono text-[9px] text-slate-400">iOS + Android</span>
          </div>
          <div className="relative mx-auto w-44 h-24 rounded-lg border border-dashed border-fuchsia-400/50 bg-slate-900/60 flex flex-col items-center justify-center">
            <div className="text-[11px] font-semibold text-fuchsia-100">View in Your Space</div>
            <div className="text-[9px] font-mono text-fuchsia-300/80 mt-1">QR → AR Quick Look / Scene Viewer</div>
          </div>
        </div>
      )

    default:
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 p-4 border border-blue-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-blue-300">2D / 3D CATALOG POC</span>
            <span className="font-mono text-[9px] text-slate-400">Side-by-Side</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 h-24">
            <div className="rounded-lg bg-slate-900/90 border border-slate-700/70 flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-slate-200">2D Photo</span>
              <span className="text-[9px] font-mono text-slate-400 mt-0.5">Standard View</span>
            </div>
            <div className="rounded-lg bg-blue-500/15 border border-blue-400/40 flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-blue-200">3D Interactive</span>
              <span className="text-[9px] font-mono text-blue-300 mt-0.5">Rotate & Zoom</span>
            </div>
          </div>
        </div>
      )
  }
}
