import { motion } from 'framer-motion'
import type { Transition, TargetAndTransition } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type MotionProps = { animate: TargetAndTransition; transition: Transition }

const pulse: MotionProps = {
  animate: { scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] },
  transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
}

const float = (delay = 0): MotionProps => ({
  animate: { y: [0, -6, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay },
})

export function HeroVisual() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem] select-none">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-8 rounded-full bg-violet-500/8 blur-2xl" />

      <svg
        viewBox="0 0 480 480"
        role="img"
        aria-label="Abstract illustration of a full-stack and AI software architecture"
        className="relative h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="hv-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="hv-teal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="hv-violet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="hv-green" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="hv-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111827" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0b1120" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="hv-panel2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f1a2e" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#070e1c" stopOpacity="0.96" />
          </linearGradient>
          <filter id="hv-glow-blue">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="hv-shadow">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000" floodOpacity="0.4" />
          </filter>
          <clipPath id="hv-card1">
            <rect x="30" y="60" width="200" height="150" rx="16" />
          </clipPath>
          <clipPath id="hv-card2">
            <rect x="250" y="60" width="200" height="150" rx="16" />
          </clipPath>
          <clipPath id="hv-card3">
            <rect x="30" y="230" width="420" height="180" rx="16" />
          </clipPath>
        </defs>

        {/* ── Grid background dots ── */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => (
            <circle
              key={`dot-${row}-${col}`}
              cx={48 + col * 56}
              cy={48 + row * 56}
              r="1.2"
              fill="#1e293b"
            />
          )),
        )}

        {/* ══ CARD 1: Code editor panel ══ */}
        <rect
          x="30"
          y="60"
          width="200"
          height="150"
          rx="16"
          fill="url(#hv-panel)"
          stroke="#1e2d45"
          strokeWidth="1"
          filter="url(#hv-shadow)"
        />
        {/* traffic lights */}
        <circle cx="52" cy="81" r="4" fill="#ff5f57" />
        <circle cx="66" cy="81" r="4" fill="#ffbd2e" />
        <circle cx="80" cy="81" r="4" fill="#28c840" />
        <rect x="52" y="94" width="90" height="1.5" rx="0.75" fill="#1e3a5f" />
        {/* code lines */}
        <rect x="52" y="108" width="28" height="7" rx="3.5" fill="#3b82f6" opacity="0.8" />
        <rect x="86" y="108" width="48" height="7" rx="3.5" fill="#c4b5fd" opacity="0.7" />
        <rect x="140" y="108" width="18" height="7" rx="3.5" fill="#64748b" opacity="0.5" />
        <rect x="60" y="122" width="20" height="7" rx="3.5" fill="#34d399" opacity="0.8" />
        <rect x="86" y="122" width="64" height="7" rx="3.5" fill="#93c5fd" opacity="0.6" />
        <rect x="156" y="122" width="20" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
        <rect x="52" y="136" width="36" height="7" rx="3.5" fill="#f472b6" opacity="0.7" />
        <rect x="94" y="136" width="50" height="7" rx="3.5" fill="#c4b5fd" opacity="0.6" />
        <rect x="52" y="150" width="24" height="7" rx="3.5" fill="#3b82f6" opacity="0.8" />
        <rect x="82" y="150" width="80" height="7" rx="3.5" fill="#e2e8f0" opacity="0.15" />
        <rect x="52" y="164" width="16" height="7" rx="3.5" fill="#34d399" opacity="0.7" />
        <rect x="74" y="164" width="48" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
        {/* cursor blink */}
        <rect x="128" y="164" width="2" height="7" rx="1" fill="#60a5fa" opacity="0.9" />

        {/* ══ CARD 2: API response panel ══ */}
        <rect
          x="252"
          y="60"
          width="198"
          height="150"
          rx="16"
          fill="url(#hv-panel2)"
          stroke="#1e2d45"
          strokeWidth="1"
          filter="url(#hv-shadow)"
        />
        {/* header bar */}
        <rect x="252" y="60" width="198" height="30" rx="16" fill="#0d1b2e" />
        <rect x="252" y="75" width="198" height="15" fill="#0d1b2e" />
        <rect x="268" y="70" width="40" height="10" rx="5" fill="#0f2744" />
        <text x="270" y="79" fill="#3b82f6" fontSize="8" fontFamily="ui-monospace, monospace" fontWeight="500">
          GET
        </text>
        <rect x="316" y="70" width="100" height="10" rx="5" fill="#0f2744" />
        <text x="320" y="79" fill="#64748b" fontSize="8" fontFamily="ui-monospace, monospace">
          /api/v1/query
        </text>
        {/* response body */}
        <text x="268" y="110" fill="#4ade80" fontSize="9" fontFamily="ui-monospace, monospace">
          200 OK
        </text>
        <text x="268" y="126" fill="#64748b" fontSize="8" fontFamily="ui-monospace, monospace">
          {'{'}
        </text>
        <text x="278" y="140" fill="#93c5fd" fontSize="8" fontFamily="ui-monospace, monospace">
          "answer":
        </text>
        <text x="326" y="140" fill="#e2e8f0" fontSize="8" fontFamily="ui-monospace, monospace">
          "Based on..."
        </text>
        <text x="278" y="154" fill="#93c5fd" fontSize="8" fontFamily="ui-monospace, monospace">
          "sources":
        </text>
        <text x="326" y="154" fill="#a78bfa" fontSize="8" fontFamily="ui-monospace, monospace">
          [3 docs]
        </text>
        <text x="278" y="168" fill="#93c5fd" fontSize="8" fontFamily="ui-monospace, monospace">
          "score":
        </text>
        <text x="318" y="168" fill="#34d399" fontSize="8" fontFamily="ui-monospace, monospace">
          0.94
        </text>
        <text x="268" y="182" fill="#64748b" fontSize="8" fontFamily="ui-monospace, monospace">
          {'}'}
        </text>

        {/* ══ CARD 3: Architecture / services panel ══ */}
        <rect
          x="30"
          y="228"
          width="420"
          height="185"
          rx="16"
          fill="url(#hv-panel)"
          stroke="#1e2d45"
          strokeWidth="1"
          filter="url(#hv-shadow)"
        />
        {/* section label */}
        <text x="48" y="252" fill="#475569" fontSize="9" fontFamily="ui-monospace, monospace" letterSpacing="1">
          ARCHITECTURE
        </text>

        {/* Service nodes */}
        {/* Client */}
        <rect x="48" y="264" width="64" height="36" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="80" y="280" fill="#60a5fa" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">React</text>
        <text x="80" y="293" fill="#475569" fontSize="7" fontFamily="ui-monospace, monospace" textAnchor="middle">Client</text>

        {/* Arrow 1 */}
        <path d="M112 282h18" stroke="#1e3a5f" strokeWidth="1.5" markerEnd="url(#arr)" />
        <path d="M130 282h-18" stroke="#1e3a5f" strokeWidth="1.5" strokeDasharray="2 2" />

        {/* API Gateway */}
        <rect x="130" y="264" width="64" height="36" rx="8" fill="#0d1b2e" stroke="#312e81" strokeWidth="1" />
        <text x="162" y="280" fill="#a78bfa" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">Spring</text>
        <text x="162" y="293" fill="#475569" fontSize="7" fontFamily="ui-monospace, monospace" textAnchor="middle">API</text>

        {/* Arrow 2 */}
        <path d="M194 282h18" stroke="#1e3a5f" strokeWidth="1.5" markerEnd="url(#arr2)" />

        {/* AI Service */}
        <rect x="212" y="264" width="64" height="36" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="244" y="280" fill="#34d399" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">FastAPI</text>
        <text x="244" y="293" fill="#475569" fontSize="7" fontFamily="ui-monospace, monospace" textAnchor="middle">AI Layer</text>

        {/* Arrow 3 */}
        <path d="M276 282h18" stroke="#1e3a5f" strokeWidth="1.5" markerEnd="url(#arr3)" />

        {/* Vector DB */}
        <rect x="294" y="264" width="64" height="36" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="326" y="280" fill="#f472b6" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">Vector</text>
        <text x="326" y="293" fill="#475569" fontSize="7" fontFamily="ui-monospace, monospace" textAnchor="middle">DB</text>

        {/* Arrow 4 */}
        <path d="M358 282h18" stroke="#1e3a5f" strokeWidth="1.5" markerEnd="url(#arr4)" />

        {/* LLM */}
        <rect x="376" y="264" width="56" height="36" rx="8" fill="#0d1b2e" stroke="#312e81" strokeWidth="1" />
        <text x="404" y="280" fill="#c4b5fd" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">LLM</text>
        <text x="404" y="293" fill="#475569" fontSize="7" fontFamily="ui-monospace, monospace" textAnchor="middle">Engine</text>

        {/* Lower row: DB + Cache + Docker */}
        {/* Postgres */}
        <rect x="48" y="322" width="64" height="30" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="80" y="341" fill="#60a5fa" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">PostgreSQL</text>

        {/* Redis */}
        <rect x="130" y="322" width="64" height="30" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="162" y="341" fill="#f87171" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">Redis</text>

        {/* Docker */}
        <rect x="212" y="322" width="64" height="30" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="244" y="341" fill="#38bdf8" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">Docker</text>

        {/* CI/CD */}
        <rect x="294" y="322" width="64" height="30" rx="8" fill="#0d1b2e" stroke="#1e3a5f" strokeWidth="1" />
        <text x="326" y="341" fill="#a78bfa" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">CI/CD</text>

        {/* AWS */}
        <rect x="376" y="322" width="56" height="30" rx="8" fill="#0d1b2e" stroke="#312e81" strokeWidth="1" />
        <text x="404" y="341" fill="#fbbf24" fontSize="8" fontFamily="ui-monospace, monospace" textAnchor="middle">AWS</text>

        {/* Connector lines from api to dbs */}
        <line x1="80" y1="300" x2="80" y2="322" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="162" y1="300" x2="162" y2="322" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="244" y1="300" x2="244" y2="322" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="326" y1="300" x2="326" y2="322" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="404" y1="300" x2="404" y2="322" stroke="#312e81" strokeWidth="1" strokeDasharray="3 2" />

        {/* ── Arrowhead markers ── */}
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#1e3a5f" />
          </marker>
          <marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#1e3a5f" />
          </marker>
          <marker id="arr3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#1e3a5f" />
          </marker>
          <marker id="arr4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#1e3a5f" />
          </marker>
        </defs>

        {/* ── Floating skill badges ── */}
        {/* Java badge */}
        <g>
          {!reduced ? (
            <motion.g {...float(0)}>
              <rect x="320" y="20" width="52" height="22" rx="11" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="0.75" />
              <text x="346" y="35" fill="#93c5fd" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">Java</text>
            </motion.g>
          ) : (
            <g>
              <rect x="320" y="20" width="52" height="22" rx="11" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="0.75" />
              <text x="346" y="35" fill="#93c5fd" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">Java</text>
            </g>
          )}
        </g>

        {/* Python badge */}
        <g>
          {!reduced ? (
            <motion.g {...float(0.8)}>
              <rect x="390" y="125" width="62" height="22" rx="11" fill="#1a2e1a" stroke="#34d399" strokeWidth="0.75" />
              <text x="421" y="140" fill="#6ee7b7" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">Python</text>
            </motion.g>
          ) : (
            <g>
              <rect x="390" y="125" width="62" height="22" rx="11" fill="#1a2e1a" stroke="#34d399" strokeWidth="0.75" />
              <text x="421" y="140" fill="#6ee7b7" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">Python</text>
            </g>
          )}
        </g>

        {/* RAG badge */}
        <g>
          {!reduced ? (
            <motion.g {...float(1.5)}>
              <rect x="8" y="155" width="46" height="22" rx="11" fill="#1e1a2e" stroke="#8b5cf6" strokeWidth="0.75" />
              <text x="31" y="170" fill="#c4b5fd" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">RAG</text>
            </motion.g>
          ) : (
            <g>
              <rect x="8" y="155" width="46" height="22" rx="11" fill="#1e1a2e" stroke="#8b5cf6" strokeWidth="0.75" />
              <text x="31" y="170" fill="#c4b5fd" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">RAG</text>
            </g>
          )}
        </g>

        {/* AI badge */}
        <g>
          {!reduced ? (
            <motion.g {...float(0.4)}>
              <rect x="8" y="420" width="50" height="22" rx="11" fill="#1e1a2e" stroke="#a855f7" strokeWidth="0.75" />
              <text x="33" y="435" fill="#e879f9" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">AI/ML</text>
            </motion.g>
          ) : (
            <g>
              <rect x="8" y="420" width="50" height="22" rx="11" fill="#1e1a2e" stroke="#a855f7" strokeWidth="0.75" />
              <text x="33" y="435" fill="#e879f9" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" fontWeight="500">AI/ML</text>
            </g>
          )}
        </g>

        {/* ── Pulsing accent dots (connection indicators) ── */}
        {!reduced ? (
          <>
            <motion.circle cx="112" cy="282" r="3.5" fill="#3b82f6" {...pulse} />
            <motion.circle cx="194" cy="282" r="3.5" fill="#8b5cf6" style={{ originX: '194px', originY: '282px' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.6 }}
            />
            <motion.circle cx="276" cy="282" r="3.5" fill="#34d399"
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const, delay: 1.2 }}
            />
          </>
        ) : (
          <>
            <circle cx="112" cy="282" r="3.5" fill="#3b82f6" />
            <circle cx="194" cy="282" r="3.5" fill="#8b5cf6" />
            <circle cx="276" cy="282" r="3.5" fill="#34d399" />
          </>
        )}
      </svg>
    </div>
  )
}
