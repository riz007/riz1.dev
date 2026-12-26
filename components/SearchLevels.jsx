"use client";

import { Button } from "@ui-sdk/react/button";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { useEffect, useMemo, useRef, useState } from "react";
import { LEVELS, VALUES } from "../data/search-levels";
import { traceSearch } from "../lib/arm64";

const RUN_MS = 900;

function describe(step, target, language) {
  const { lo, hi, mid, value } = step;
  const left = hi - lo;
  const rust = language === "rust";
  switch (step.statement) {
    case "setup":
      return `Start with all ${VALUES.length} values.`;
    case "mid":
      return `Halfway between ${lo} and ${hi} is ${mid}${left % 2 ? ", rounded down" : ""}.`;
    case "read":
      return `The value at ${mid} is ${value}.${rust ? " The cmp and b.hs before the load are Rust's bounds check." : ""}`;
    case "equal":
      return value === target
        ? `${value} is the target.`
        : `${value} is not ${target}.`;
    case "less":
    case "greater": {
      const move =
        step.statement === "less"
          ? `${value} is too small, so lo becomes ${lo}.`
          : `${value} is too big, so hi becomes ${hi}.`;
      return rust
        ? `${move} The compiler replaced this if/else with two instructions that never branch.`
        : move;
    }
    case "loop":
      return left
        ? `${left} ${left === 1 ? "value" : "values"} left to search.`
        : "Nothing left to search.";
    case "found":
      return `Found ${target} at index ${step.result}${rust ? ` after ${step.executed} instructions` : ""}.`;
    default:
      return `${target} is not in the list${rust ? `. That took ${step.executed} instructions` : ""}.`;
  }
}

function Listing({ label, children, follow }) {
  const ref = useRef(null);
  useEffect(() => {
    const pane = ref.current;
    const active = pane.querySelectorAll("[data-active]");
    if (!active.length) return;
    const top = active[0].offsetTop;
    const bottom = active[active.length - 1].offsetTop + active[0].offsetHeight;
    // A loop's rows can sit at both ends of the listing: then show the first ones.
    const fits = bottom - top <= pane.clientHeight;
    pane.scrollTop = fits
      ? (top + bottom - pane.clientHeight) / 2
      : top - active[0].offsetHeight;
  }, [follow]);
  return (
    <pre
      className="levels-code"
      ref={ref}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <code>{children}</code>
    </pre>
  );
}

export default function SearchLevels() {
  const [language, setLanguage] = useState("rust");
  const [target, setTarget] = useState(62);
  const [at, setAt] = useState(0);
  const [running, setRunning] = useState(false);

  const steps = useMemo(
    () => traceSearch(LEVELS.rust.rows, VALUES, target),
    [target],
  );
  const last = steps.length - 1;
  const step = steps[at];
  const level = LEVELS[language];
  const lines = level.lines[step.statement];

  useEffect(() => {
    if (!running) return undefined;
    if (at === last) {
      setRunning(false);
      return undefined;
    }
    const timer = setTimeout(() => setAt(at + 1), RUN_MS);
    return () => clearTimeout(timer);
  }, [running, at, last]);

  const find = (value) => {
    if (value === null) return;
    setTarget(value);
    setAt(0);
    setRunning(false);
  };
  const move = (by) => {
    setRunning(false);
    setAt(at + by);
  };
  const run = () => {
    if (at === last) setAt(0);
    setRunning(!running);
  };

  const isActive = ([offset, , , line]) =>
    line === undefined ? step.addresses.includes(offset) : lines.includes(line);

  return (
    <section className="levels" aria-labelledby="levels-title">
      <h2 className="levels-title" id="levels-title">
        Binary search, from source to machine code
      </h2>

      <div className="levels-controls">
        <Field className="levels-find">
          <FieldLabel>Find</FieldLabel>
          <NumberInput value={target} onValueChange={find} min={0} max={99}>
            <NumberInputGroup className="levels-number">
              <NumberInputDecrement aria-label="Decrease">
                −
              </NumberInputDecrement>
              <NumberInputControl />
              <NumberInputIncrement aria-label="Increase">
                +
              </NumberInputIncrement>
            </NumberInputGroup>
          </NumberInput>
        </Field>
        <div className="levels-buttons">
          <Button className="retro-btn primary" onClick={run}>
            {running ? "Pause" : "Run"}
          </Button>
          <Button
            className="retro-btn"
            onClick={() => move(-1)}
            disabled={at === 0}
            focusableWhenDisabled
          >
            Back
          </Button>
          <Button
            className="retro-btn"
            onClick={() => move(1)}
            disabled={at === last}
            focusableWhenDisabled
          >
            Step
          </Button>
        </div>
      </div>

      <ol className="levels-values" start={0} aria-label="Values">
        {VALUES.map((value, i) => (
          <li
            key={value}
            data-out={i < step.lo || i >= step.hi || undefined}
            data-mid={i === step.mid || undefined}
          >
            {value}
          </li>
        ))}
      </ol>

      <div className="levels-state">
        <p aria-live={running && at !== last ? "off" : "polite"}>
          {describe(step, target, language)}
        </p>
        <dl>
          {["lo", "hi", "mid", "value"].map((name) => (
            <div key={name}>
              <dt>
                {name}
                {level.registers[name] && <span> {level.registers[name]}</span>}
              </dt>
              <dd>{step[name] ?? "–"}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="levels-panes">
        <div>
          <SegmentedControl
            className="levels-languages"
            aria-label="Language"
            value={language}
            onValueChange={setLanguage}
          >
            {Object.entries(LEVELS).map(([id, { label }]) => (
              <SegmentedControlItem key={id} value={id}>
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <Listing
            label={`${level.label} source`}
            follow={`${language} ${at} ${target}`}
          >
            {level.source.split("\n").map((text, i) => (
              <span key={i} data-active={lines.includes(i + 1) || undefined}>
                {text}
              </span>
            ))}
          </Listing>
        </div>
        <div>
          <h3 className="levels-output">{level.output}</h3>
          <Listing label={level.output} follow={`${language} ${at} ${target}`}>
            {level.rows.map((row) => (
              <span key={row[0]} data-active={isActive(row) || undefined}>
                <i>
                  {language === "rust"
                    ? row[0].toString(16).padStart(2, "0")
                    : row[0]}
                </i>
                <b>{row[1]}</b>
                {row[2]}
              </span>
            ))}
          </Listing>
        </div>
      </div>
      <p className="levels-origin">{level.origin}</p>
    </section>
  );
}
