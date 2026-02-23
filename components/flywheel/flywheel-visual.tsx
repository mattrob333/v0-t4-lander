"use client"

import { useState } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { Search, Phone, Target, Briefcase, Star } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface StageNode {
  number: number
  name: string
  outcome: string
  icon: LucideIcon
}

const stages: StageNode[] = [
  { number: 1, name: "SEO & Content", outcome: "Organic visibility", icon: Search },
  { number: 2, name: "Call Handling", outcome: "Every call answered", icon: Phone },
  { number: 3, name: "Lead Conversion", outcome: "No lead left behind", icon: Target },
  { number: 4, name: "Job Execution", outcome: "Higher ticket value", icon: Briefcase },
  { number: 5, name: "Reviews", outcome: "Reputation compounds", icon: Star },
]

// Positions for 5 nodes arranged in a pentagon (clockwise from top)
// Center at 250,250, radius 170
const nodePositions = [
  { x: 250, y: 80 },   // Top (12 o'clock)
  { x: 412, y: 198 },  // Top-right (about 1:30)
  { x: 350, y: 380 },  // Bottom-right (about 4:30)
  { x: 150, y: 380 },  // Bottom-left (about 7:30)
  { x: 88, y: 198 },   // Top-left (about 10:30)
]

// Generate curved arrow paths between consecutive nodes
function getArrowPath(fromIdx: number, toIdx: number): string {
  const from = nodePositions[fromIdx]
  const to = nodePositions[toIdx]
  const cx = 250
  const cy = 250

  // Offset start/end points outward from node centers (radius ~38px)
  const nodeRadius = 38
  const dx1 = to.x - from.x
  const dy1 = to.y - from.y
  const dist = Math.sqrt(dx1 * dx1 + dy1 * dy1)
  const startX = from.x + (dx1 / dist) * nodeRadius
  const startY = from.y + (dy1 / dist) * nodeRadius
  const endX = to.x - (dx1 / dist) * (nodeRadius + 8)
  const endY = to.y - (dy1 / dist) * (nodeRadius + 8)

  // Control point: push outward from center for a nice curve
  const midX = (startX + endX) / 2
  const midY = (startY + endY) / 2
  const pushX = (midX - cx) * 0.35
  const pushY = (midY - cy) * 0.35
  const cpX = midX + pushX
  const cpY = midY + pushY

  return `M ${startX} ${startY} Q ${cpX} ${cpY} ${endX} ${endY}`
}

export function FlywheelVisual() {
  const [activeStage, setActiveStage] = useState<number | null>(null)

  return (
    <SectionWrapper variant="white">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
          How the Flywheel Works
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
          Five stages. One compounding system. Each stage feeds the next,
          creating an accelerating cycle of growth.
        </p>
      </div>

      {/* Desktop: circular/pentagonal layout */}
      <div className="mt-12 hidden md:block">
        <div className="mx-auto" style={{ maxWidth: 500 }}>
          <svg
            viewBox="0 0 500 470"
            className="w-full"
            aria-label="AI Growth Flywheel diagram showing five interconnected stages"
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="#0d9488" />
              </marker>
              <marker
                id="arrowhead-active"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="#26aea5" />
              </marker>
            </defs>

            {/* Center text */}
            <text
              x="250"
              y="238"
              textAnchor="middle"
              className="fill-navy-900 font-heading text-lg font-semibold"
              style={{ fontSize: 18 }}
            >
              Compounding
            </text>
            <text
              x="250"
              y="262"
              textAnchor="middle"
              className="fill-navy-900 font-heading text-lg font-semibold"
              style={{ fontSize: 18 }}
            >
              Growth
            </text>

            {/* Curved arrows between nodes */}
            {stages.map((_, i) => {
              const nextIdx = (i + 1) % stages.length
              const isActive =
                activeStage === i || activeStage === nextIdx
              return (
                <path
                  key={`arrow-${i}`}
                  d={getArrowPath(i, nextIdx)}
                  fill="none"
                  stroke={isActive ? "#26aea5" : "#0d9488"}
                  strokeWidth={isActive ? 3 : 2}
                  strokeDasharray={isActive ? "none" : "6 4"}
                  markerEnd={
                    isActive
                      ? "url(#arrowhead-active)"
                      : "url(#arrowhead)"
                  }
                  className="transition-all duration-300"
                  opacity={isActive ? 1 : 0.5}
                />
              )
            })}

            {/* Node circles and labels */}
            {stages.map((stage, i) => {
              const pos = nodePositions[i]
              const isActive = activeStage === i
              return (
                <g
                  key={stage.number}
                  onMouseEnter={() => setActiveStage(i)}
                  onMouseLeave={() => setActiveStage(null)}
                  className="cursor-pointer"
                >
                  {/* Outer glow when active */}
                  {isActive && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="44"
                      fill="none"
                      stroke="#0d9488"
                      strokeWidth="2"
                      opacity="0.3"
                    />
                  )}
                  {/* Main circle */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="36"
                    fill={isActive ? "#0d9488" : "#0a1628"}
                    stroke={isActive ? "#26aea5" : "#0d9488"}
                    strokeWidth="2"
                    className="transition-colors duration-300"
                  />
                  {/* Stage number */}
                  <text
                    x={pos.x}
                    y={pos.y + 1}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#f5f0e8"
                    style={{ fontSize: 16, fontWeight: 600 }}
                  >
                    {stage.number}
                  </text>
                  {/* Stage name label below */}
                  <text
                    x={pos.x}
                    y={pos.y + 54}
                    textAnchor="middle"
                    className="fill-navy-900"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {stage.name}
                  </text>
                  {/* Outcome label */}
                  <text
                    x={pos.x}
                    y={pos.y + 70}
                    textAnchor="middle"
                    className="fill-navy-400"
                    style={{ fontSize: 11 }}
                  >
                    {stage.outcome}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* Mobile: vertical list with connecting arrows */}
      <div className="mt-10 md:hidden">
        <div className="mx-auto max-w-sm space-y-0">
          {stages.map((stage, i) => {
            const Icon = stage.icon
            return (
              <div key={stage.number}>
                <div className="flex items-center gap-4 rounded-lg border border-cream-300 bg-white p-4 shadow-sm">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-navy-900 text-cream-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-xs font-semibold text-white">
                        {stage.number}
                      </span>
                      <span className="font-heading text-lg font-semibold text-navy-900">
                        {stage.name}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-navy-500">
                      {stage.outcome}
                    </p>
                  </div>
                </div>
                {/* Connecting arrow */}
                {i < stages.length - 1 && (
                  <div className="flex justify-center py-2">
                    <svg width="24" height="28" viewBox="0 0 24 28">
                      <line
                        x1="12"
                        y1="0"
                        x2="12"
                        y2="20"
                        stroke="#0d9488"
                        strokeWidth="2"
                      />
                      <polygon
                        points="6 18, 12 26, 18 18"
                        fill="#0d9488"
                      />
                    </svg>
                  </div>
                )}
                {/* Loop-back arrow after last stage */}
                {i === stages.length - 1 && (
                  <div className="flex items-center justify-center gap-2 py-3">
                    <svg width="120" height="32" viewBox="0 0 120 32">
                      <path
                        d="M 60 4 C 20 4, 4 16, 4 28 M 60 4 C 100 4, 116 16, 116 28"
                        fill="none"
                        stroke="#0d9488"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <text
                        x="60"
                        y="22"
                        textAnchor="middle"
                        fill="#0d9488"
                        style={{ fontSize: 10, fontWeight: 600 }}
                      >
                        CYCLE REPEATS
                      </text>
                    </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
