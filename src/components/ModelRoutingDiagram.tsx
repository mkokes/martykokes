import { routingCloudGroups } from "../data/workflow";

/**
 * Tailnet, model routing, and observability topology diagram.
 *
 * Mirrors WorkflowDiagram's fixed-canvas inline SVG approach (1174x520 user units) so it scales
 * cleanly, follows the site's light/dark theme tokens in index.css, and scrolls horizontally
 * below 720px rather than shrinking labels below legibility.
 */

const CANVAS_W = 1174;
const CANVAS_H = 520;

export default function ModelRoutingDiagram() {
  return (
    <div className="workflow-diagram">
      <div className="workflow-canvas">
        <svg
          className="workflow-svg"
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          role="img"
          aria-label="Model routing and infrastructure diagram: the Phone connects to the Workstation running the Hermes gateway and all eight profiles. Seven cloud-primary profiles route to OpenRouter first, then fall back to the Server running llama.cpp (qwen2.5-7b-instruct) over Tailscale HTTPS, and finally to local Ollama. Sideshow routes to the Server first, then local Ollama, then OpenRouter. Cody and Rev are trialling Langfuse, which receives their OpenRouter traces."
        >
          <defs>
            <pattern id="mr-grid" width="112" height="96" patternUnits="userSpaceOnUse">
              <path className="wd-grid-line" d="M 112 0 H 0 V 96" />
            </pattern>
            <marker
              id="mr-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path className="wd-arrow-head" d="M 0 1.5 L 8 5 L 0 8.5 z" />
            </marker>
            <marker
              id="mr-arrow-fallback"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path className="wd-arrow-head wd-arrow-head-rework" d="M 0 1.5 L 8 5 L 0 8.5 z" />
            </marker>
          </defs>

          <rect className="wd-canvas-bg" width={CANVAS_W} height={CANVAS_H} />
          <rect width={CANVAS_W} height={CANVAS_H} fill="url(#mr-grid)" />

          {/* Column 1: Phone client */}
          <g className="wd-node">
            <rect className="wd-node-box" x="24" y="24" width="300" height="64" rx="10" />
            <text className="wd-node-title" x="174" y="51">
              Phone
            </text>
            <text className="wd-node-sub" x="174" y="69">
              Telegram · Slack · Android client
            </text>
          </g>

          {/* Column 1: Workstation gateway host */}
          <rect className="mr-zone-box" x="24" y="122" width="300" height="374" rx="12" />
          <text className="mr-zone-title" x="40" y="145">
            Workstation
          </text>
          <text className="mr-zone-sub" x="40" y="161">
            Windows · Hermes gateway · 8 profiles
          </text>

          {/* 7 Cloud-Primary Profiles card */}
          <g className="wd-node">
            <rect className="wd-node-box" x="40" y="174" width="268" height="154" rx="10" />
            <text className="wd-node-title" x="174" y="197">
              7 Cloud-Primary Profiles
            </text>
            {routingCloudGroups.map((group, idx) => {
              const rowY = 220 + idx * 21;
              return (
                <g key={group.bots}>
                  <text className="mr-row-label" x="54" y={rowY}>
                    {group.bots}
                  </text>
                  <text className="mr-row-model" x="294" y={rowY} textAnchor="end">
                    {group.model}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Sideshow card */}
          <g className="wd-node">
            <rect className="wd-node-box" x="40" y="342" width="268" height="64" rx="10" />
            <text className="wd-node-title" x="174" y="370">
              Sideshow (Offload)
            </text>
            <text className="wd-node-sub" x="174" y="388">
              tailnet-first · cron &amp; summaries
            </text>
          </g>

          {/* Local Ollama card */}
          <g className="wd-node">
            <rect className="wd-node-box" x="40" y="420" width="268" height="62" rx="10" />
            <text className="wd-node-title" x="174" y="446">
              Local Ollama
            </text>
            <text className="wd-node-sub" x="174" y="464">
              qwen3.5:9b · qwen2.5-coder:7b (Cody)
            </text>
          </g>

          {/* Column 2: OpenRouter */}
          <g className="wd-node">
            <rect className="wd-node-box" x="416" y="148" width="340" height="118" rx="10" />
            <text className="wd-node-title" x="586" y="175">
              OpenRouter
            </text>
            <text className="wd-node-sub" x="586" y="195">
              openrouter.ai/api/v1 · &lt;profile&gt;-openrouter
            </text>
            <text className="wd-node-sub" x="586" y="213">
              Per-bot keys for Cody &amp; Rev (attribution)
            </text>
            <text className="wd-node-sub" x="586" y="233">
              Primary (7 bots) · Hop 2 fallback (Sideshow)
            </text>
          </g>

          {/* Column 2: Server llama.cpp box */}
          <rect className="mr-zone-box" x="416" y="304" width="340" height="192" rx="12" />
          <text className="mr-zone-title" x="432" y="327">
            Server
          </text>
          <text className="mr-zone-sub" x="432" y="343">
            Linux · Quadro M4000 · tailnet-only
          </text>
          <g className="wd-node">
            <rect className="wd-node-box" x="432" y="356" width="308" height="126" rx="10" />
            <text className="wd-node-title" x="586" y="381">
              llama.cpp (llama-server)
            </text>
            <text className="wd-node-sub" x="586" y="401">
              Server → :8080
            </text>
            <text className="wd-node-sub" x="586" y="420">
              qwen2.5-7b-instruct (Q4_K_M · 32K ctx)
            </text>
            <text className="wd-node-sub" x="586" y="439">
              Primary (Sideshow) · Hop 1 fallback (7 bots)
            </text>
            <text className="wd-node-sub" x="586" y="458">
              Key-gated /metrics (Prometheus)
            </text>
          </g>

          {/* Column 3: 3-Hop Fallback Order summary */}
          <rect className="mr-zone-box" x="848" y="304" width="302" height="192" rx="12" />
          <text className="mr-zone-title" x="864" y="327">
            3-Hop Fallback Order
          </text>
          <text className="mr-zone-sub" x="864" y="343">
            Degrades to slow, not dead
          </text>
          <g className="wd-node">
            <rect className="wd-node-box" x="864" y="356" width="270" height="126" rx="10" />
            <text className="mr-row-label" x="878" y="381">
              7 Cloud-Primary Bots
            </text>
            <text className="mr-row-model" x="878" y="399">
              1. OpenRouter → 2. Server → 3. Ollama
            </text>
            <text className="mr-row-label" x="878" y="427">
              Sideshow (Offload)
            </text>
            <text className="mr-row-model" x="878" y="445">
              1. Server → 2. Ollama → 3. OpenRouter
            </text>
            <text className="mr-row-model" x="878" y="468">
              Tailnet
            </text>
          </g>

          {/* Connectors */}
          {/* Phone -> Workstation */}
          <path className="wd-edge-solid" d="M 174 88 V 119" markerEnd="url(#mr-arrow)" />
          <text className="mr-edge-label" x="184" y="108">
            tailnet
          </text>

          {/* 7 Cloud-Primary Profiles -> OpenRouter (Primary) */}
          <path className="wd-edge-solid" d="M 308 207 H 413" markerEnd="url(#mr-arrow)" />
          <text className="mr-edge-label" x="362" y="198" textAnchor="middle">
            Primary
          </text>

          {/* 7 Cloud-Primary Profiles -> Server (Hop 1 fallback) */}
          <path
            className="wd-edge-rework"
            d="M 308 286 H 346 V 382 H 429"
            markerEnd="url(#mr-arrow-fallback)"
          />
          <text className="mr-edge-label" x="362" y="277" textAnchor="middle">
            Hop 1
          </text>

          {/* Sideshow -> Server (Primary) */}
          <path
            className="wd-edge-solid"
            d="M 308 374 H 368 V 418 H 429"
            markerEnd="url(#mr-arrow)"
          />
          <text className="mr-edge-label" x="388" y="410" textAnchor="middle">
            Primary
          </text>

          {/* Server -> Local Ollama (Hop 2 / Sideshow Hop 1) */}
          <path
            className="wd-edge-rework"
            d="M 432 452 H 311"
            markerEnd="url(#mr-arrow-fallback)"
          />
          <text className="mr-edge-label" x="370" y="470" textAnchor="middle">
            Hop 2 (Ollama)
          </text>

          {/* Column 3: Observability — Langfuse trial */}
          <rect className="mr-zone-box" x="848" y="148" width="302" height="118" rx="12" />
          <text className="mr-zone-title" x="864" y="171">
            Observability
          </text>
          <text className="mr-zone-sub" x="864" y="187">
            Langfuse · trial
          </text>
          <text className="wd-node-sub" x="864" y="209">
            Cody &amp; Rev traces
          </text>
          <text className="wd-node-sub" x="864" y="227">
            via OpenRouter Broadcast
          </text>
          <text className="wd-node-sub" x="864" y="245">
            latency · tokens · cost
          </text>

          {/* OpenRouter -> Langfuse (trial) */}
          <path className="wd-edge-solid" d="M 756 207 H 841" markerEnd="url(#mr-arrow)" />
          <text className="mr-edge-label" x="798" y="198" textAnchor="middle">
            traces
          </text>
        </svg>
      </div>

      <div className="workflow-legend">
        <span className="workflow-legend-heading">Legend</span>
        <span className="workflow-legend-item">
          <span className="workflow-legend-swatch" />
          Host / service
        </span>
        <span className="workflow-legend-item">
          <span className="workflow-legend-swatch human" />
          Tailnet / remote
        </span>
        <span className="workflow-legend-item">
          <svg className="workflow-legend-line" viewBox="0 0 28 8" aria-hidden="true">
            <path className="wd-edge-solid" d="M 0 4 H 21" />
            <path className="wd-legend-arrow" d="M 21 1 L 27 4 L 21 7 z" />
          </svg>
          Primary route
        </span>
        <span className="workflow-legend-item">
          <svg className="workflow-legend-line" viewBox="0 0 28 8" aria-hidden="true">
            <path className="wd-edge-rework" d="M 0 4 H 21" />
            <path className="wd-legend-arrow-rework" d="M 21 1 L 27 4 L 21 7 z" />
          </svg>
          Fallback hop
        </span>
      </div>
    </div>
  );
}
