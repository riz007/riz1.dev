// Chart coordinate space
const CX0 = 28,
  CX1 = 256,
  CY0 = 14,
  CY1 = 174;
const N_MAX = 100;
const N_PTS = 60;

// Log-scale normalization so all 5 classes are visually distinct
const LOG_D = Math.log10(N_MAX * N_MAX + 1);
function logNorm(v) {
  return Math.log10(Math.max(0.001, v) + 1) / LOG_D;
}

function toXY(n, val) {
  const x = CX0 + ((n - 1) / (N_MAX - 1)) * (CX1 - CX0);
  const y = CY1 - logNorm(val) * (CY1 - CY0);
  return { x: +x.toFixed(2), y: +y.toFixed(2) };
}

function makeD(f) {
  return (
    "M " +
    Array.from({ length: N_PTS }, (_, i) => {
      const n = 1 + (N_MAX - 1) * (i / (N_PTS - 1));
      const { x, y } = toXY(n, f(n));
      return `${x},${y}`;
    }).join(" L ")
  );
}

const CURVES = [
  { label: "O(1)", f: () => 1 },
  { label: "O(log n)", f: (n) => Math.log2(n), accent: true },
  { label: "O(n)", f: (n) => n },
  { label: "O(n log n)", f: (n) => n * Math.log2(n) },
  { label: "O(n²)", f: (n) => n * n },
];

export function ComplexityChart() {
  return (
    <section className="dsa-viz-block">
      <h2 className="dsa-h">How runtime grows with input</h2>
      <p className="dsa-note">
        Binary search is O(log n). The vertical axis is logarithmic, for 1 to
        100 values.
      </p>
      <div className="dsa-chart-shell">
        <svg
          viewBox="0 0 320 192"
          className="dsa-svg"
          aria-label="Runtime against input size. From slowest to fastest growth: O(1), O(log n), O(n), O(n log n), O(n²)."
          role="img"
        >
          {[0.25, 0.5, 0.75, 1].map((p) => {
            const y = +(CY1 - p * (CY1 - CY0)).toFixed(1);
            return (
              <line
                key={p}
                x1={CX0}
                y1={y}
                x2={CX1}
                y2={y}
                stroke="var(--color-rule)"
                strokeWidth="0.5"
              />
            );
          })}
          <path
            d={`M${CX0} ${CY0 - 4}V${CY1}H${CX1 + 8}`}
            fill="none"
            stroke="var(--color-edge)"
            strokeWidth="1"
          />
          <text
            x={(CX0 + CX1) / 2}
            y={CY1 + 12}
            fontSize="7"
            fill="var(--color-ink-2)"
            textAnchor="middle"
          >
            values
          </text>
          <text
            x={CX0 - 8}
            y={(CY0 + CY1) / 2}
            fontSize="7"
            fill="var(--color-ink-2)"
            textAnchor="middle"
            transform={`rotate(-90 ${CX0 - 8} ${(CY0 + CY1) / 2})`}
          >
            time
          </text>
          {CURVES.map((c) => {
            const colour = c.accent
              ? "var(--color-accent-ink)"
              : "var(--color-ink-3)";
            return (
              <g key={c.label}>
                <path
                  d={makeD(c.f)}
                  fill="none"
                  stroke={colour}
                  strokeWidth={c.accent ? 2.5 : 1}
                />
                <text
                  x={CX1 + 6}
                  y={toXY(N_MAX, c.f(N_MAX)).y + 2.5}
                  fontSize="7.5"
                  fontWeight={c.accent ? 700 : 400}
                  fill={c.accent ? colour : "var(--color-ink-2)"}
                >
                  {c.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}

const AI_ITEMS = [
  {
    algo: "Sliding window",
    use: "Manages LLM context windows and streaming token buffers during inference.",
  },
  {
    algo: "k-nearest neighbour",
    use: "Powers semantic similarity search in RAG pipelines and vector embeddings.",
  },
  {
    algo: "Graph traversal",
    use: "Agent task planning, dependency resolution and multi-tool orchestration.",
  },
  {
    algo: "Dynamic programming",
    use: "Edit distance between texts, and Viterbi decoding in sequence models.",
  },
  {
    algo: "Hash maps and tries",
    use: "KV-cache prefix reuse, prompt deduplication and fast token lookup tables.",
  },
  {
    algo: "Priority queues",
    use: "Multi-agent scheduling, LLM request batching and rate-limit enforcement.",
  },
];

export function AlgorithmsInAI() {
  return (
    <section className="dsa-viz-block">
      <h2 className="dsa-h">Algorithms inside AI systems</h2>
      <dl className="dsa-pairs">
        {AI_ITEMS.map((item) => (
          <div key={item.algo}>
            <dt>{item.algo}</dt>
            <dd>{item.use}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const REASONS = [
  {
    title: "A prompt is not a program",
    body: "LLMs suggest. Engineers decide what runs, when and why. Correctness and safety still require human reasoning.",
  },
  {
    title: "Efficiency costs money",
    body: "An agent loop that makes O(n²) API calls in production is expensive. Knowing the complexity is a cost control.",
  },
  {
    title: "Agents need debugging",
    body: "When an agentic pipeline fails silently, you trace execution graphs, inspect state machines and reason about concurrency.",
  },
];

export function WhyItStillMatters() {
  return (
    <section className="dsa-viz-block">
      <h2 className="dsa-h">Why it still matters with AI</h2>
      <dl className="dsa-pairs">
        {REASONS.map((r) => (
          <div key={r.title}>
            <dt>{r.title}</dt>
            <dd>{r.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
