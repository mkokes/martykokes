import { diagramLanes, diagramNodes } from "../data/workflow";

/**
 * The agent pipeline as a swimlane diagram.
 *
 * Everything is drawn into one inline SVG over a fixed 1120x672 user-unit canvas, so the
 * connectors are computed from the node geometry instead of measured in the DOM, and the whole
 * board scales to the figure's width. The canvas colours follow the site theme (see index.css).
 */

/** Fixed geometry, in user units. */
const LANE_H = 96;
const OWNER_W = 196;
const NODE_W = 118;
const NODE_H = 58;
const NODE_RADIUS = 10;
const CANVAS_W = 1120;
const CANVAS_H = diagramLanes.length * LANE_H;
const AVATAR_SIZE = 56;
const AVATAR_X = OWNER_W - 18 - AVATAR_SIZE;
const OWNER_NAME_X = 18;
const OWNER_NAME_LINE_H = 15;
const HUMAN_ICON_SCALE = 28 / 24;

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
}

/** Places every node on the canvas; returns the lanes and a box per node id. */
function layout() {
  const boxes: Record<string, Box> = {};
  const lanes = diagramLanes.map((lane, index) => {
    const top = index * LANE_H;
    const nodes = diagramNodes
      .filter((node) => node.lane === lane.id)
      .map((node) => {
        const left = OWNER_W + node.left;
        const box: Box = {
          left,
          right: left + NODE_W,
          top: top + (LANE_H - NODE_H) / 2,
          bottom: top + (LANE_H + NODE_H) / 2,
          cx: left + NODE_W / 2,
          cy: top + LANE_H / 2,
        };
        boxes[node.id] = box;
        return { node, box };
      });
    return { lane, top, nodes };
  });
  return { lanes, boxes };
}

/** Forward handoffs and the dashed rework loops, as SVG path data over the laid-out boxes. */
function connectors(b: Record<string, Box>) {
  return [
    {
      d: `M ${b.intake.right} ${b.intake.cy} H ${b.intake.right + 18} V ${b.spec.cy} H ${b.spec.left - 3}`,
    },
    { d: `M ${b.spec.right} ${b.spec.cy} H ${b.plan.left - 3}` },
    { d: `M ${b.plan.cx} ${b.plan.bottom} V ${b.appPlan.top - 3}` },
    {
      d: `M ${b.appPlan.right} ${b.appPlan.cy} H ${b.design.left - 18} V ${b.design.cy} H ${b.design.left - 3}`,
    },
    {
      d: `M ${b.design.right} ${b.design.cy} H ${b.build.left - 16} V ${b.build.cy} H ${b.build.left - 3}`,
    },
    {
      d: `M ${b.build.right} ${b.build.cy} H ${b.qa.left - 14} V ${b.qa.cy} H ${b.qa.left - 3}`,
    },
    { d: `M ${b.qa.right} ${b.qa.cy} H ${b.qa.right + 14} V ${b.audit.cy} H ${b.audit.right + 3}` },
    { d: `M ${b.audit.cx} ${b.audit.top} V ${b.appMerge.cy} H ${b.appMerge.left - 3}` },
    { d: `M ${b.appMerge.cx} ${b.appMerge.top} V ${b.close.bottom + 3}` },
    {
      d: `M ${b.appPlan.right} ${b.appPlan.cy} H ${b.plan.right + 22} V ${b.plan.cy} H ${b.plan.right + 3}`,
      rework: true,
    },
    {
      d: `M ${b.qa.left} ${b.qa.cy} H ${b.build.cx + 18} V ${b.build.bottom + 3}`,
      rework: true,
    },
    {
      d: `M ${b.audit.left} ${b.audit.cy} H ${b.build.cx - 18} V ${b.build.bottom + 3}`,
      rework: true,
    },
  ];
}

/** The person glyph in Marty's lane badge, drawn in a 24x24 box. */
function HumanIcon() {
  return (
    <>
      <circle cx="10" cy="7" r="4" />
      <path d="M3 20c0-3.8 3.1-7 7-7 1.5 0 2.9.5 4 1.3" />
      <path d="M16.5 14.5l3 3L14 23H11v-3l5.5-5.5z" />
    </>
  );
}

export default function WorkflowDiagram() {
  const { lanes, boxes } = layout();

  return (
    <div className="workflow-diagram">
      <div className="workflow-canvas">
        <svg
          className="workflow-svg"
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          role="img"
          aria-label="Swimlane diagram of the agent pipeline: Hermes, Rubber Ducky, Marty, Picasso, Cody, Mantis and Rev across eight stages. Solid arrows hand work to the next owner; dashed arrows are rework, returning a rejected plan to the planner and QA defects and audit findings to the builder."
        >
          <defs>
            <pattern id="wd-grid" width="112" height={LANE_H} patternUnits="userSpaceOnUse">
              <path className="wd-grid-line" d={`M 112 0 H 0 V ${LANE_H}`} />
            </pattern>
            <marker
              id="wd-arrow"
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
              id="wd-arrow-rework"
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
          <rect width={CANVAS_W} height={CANVAS_H} fill="url(#wd-grid)" />

          {lanes.map(({ lane, top }) => {
            const words = lane.name.split(" ");
            const nameY = top + LANE_H / 2 + 4 - ((words.length - 1) * OWNER_NAME_LINE_H) / 2;
            return (
              <g key={lane.id}>
                <rect className="wd-lane-bg" x="0" y={top} width={OWNER_W} height={LANE_H} />
                {top > 0 && (
                  <line className="wd-lane-rule" x1="0" y1={top} x2={CANVAS_W} y2={top} />
                )}
                <text className="wd-owner-name" x={OWNER_NAME_X} y={nameY}>
                  {words.map((word, i) => (
                    <tspan key={word} x={OWNER_NAME_X} y={nameY + i * OWNER_NAME_LINE_H}>
                      {word}
                    </tspan>
                  ))}
                </text>
                {lane.human ? (
                  <g className="wd-human-badge">
                    <rect
                      x={AVATAR_X}
                      y={top + 20}
                      width={AVATAR_SIZE}
                      height={AVATAR_SIZE}
                      rx="12"
                    />
                    <g
                      transform={`translate(${AVATAR_X + 14} ${top + 34}) scale(${HUMAN_ICON_SCALE})`}
                    >
                      <HumanIcon />
                    </g>
                  </g>
                ) : (
                  <image
                    x={AVATAR_X}
                    y={top + 20}
                    width={AVATAR_SIZE}
                    height={AVATAR_SIZE}
                    href={lane.avatar}
                  />
                )}
              </g>
            );
          })}

          <line className="wd-owner-rule" x1={OWNER_W} y1="0" x2={OWNER_W} y2={CANVAS_H} />

          {lanes.map(({ nodes }) =>
            nodes.map(({ node, box }) => (
              <g key={node.id} className={node.human ? "wd-node wd-node-human" : "wd-node"}>
                <rect
                  className="wd-node-box"
                  x={box.left}
                  y={box.top}
                  width={NODE_W}
                  height={NODE_H}
                  rx={NODE_RADIUS}
                />
                <text className="wd-node-title" x={box.cx} y={box.cy - 3}>
                  {node.title}
                </text>
                <text className="wd-node-sub" x={box.cx} y={box.cy + 13}>
                  {node.sub}
                </text>
              </g>
            )),
          )}

          {connectors(boxes).map((edge) => (
            <path
              key={edge.d}
              className={edge.rework ? "wd-edge-rework" : "wd-edge-solid"}
              d={edge.d}
              markerEnd={edge.rework ? "url(#wd-arrow-rework)" : "url(#wd-arrow)"}
            />
          ))}
        </svg>
      </div>

      <div className="workflow-legend">
        <span className="workflow-legend-heading">Legend</span>
        <span className="workflow-legend-item">
          <span className="workflow-legend-swatch" />
          Bot step
        </span>
        <span className="workflow-legend-item">
          <span className="workflow-legend-swatch human" />
          Human gate
        </span>
        <span className="workflow-legend-item">
          <svg className="workflow-legend-line" viewBox="0 0 28 8" aria-hidden="true">
            <path className="wd-edge-solid" d="M 0 4 H 21" />
            <path className="wd-legend-arrow" d="M 21 1 L 27 4 L 21 7 z" />
          </svg>
          Handoff to next owner
        </span>
        <span className="workflow-legend-item">
          <svg className="workflow-legend-line" viewBox="0 0 28 8" aria-hidden="true">
            <path className="wd-edge-rework" d="M 0 4 H 21" />
            <path className="wd-legend-arrow-rework" d="M 21 1 L 27 4 L 21 7 z" />
          </svg>
          Rework — returned to owner
        </span>
      </div>
    </div>
  );
}
