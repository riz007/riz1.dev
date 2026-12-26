import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createAgent } from "@ui-sdk/react/agent";
import { expect, test, vi } from "vitest";
import SearchLevels from "../components/SearchLevels";
import { LEVELS, VALUES } from "../data/search-levels";
import { traceSearch } from "../lib/arm64";

test("the compiled bytes find the same index as the JavaScript source, for every target", () => {
  const search = new Function(`return ${LEVELS.javascript.source}`)();
  for (let target = 0; target < 100; target++) {
    const { result } = traceSearch(LEVELS.rust.rows, VALUES, target).at(-1);
    expect(result, `target ${target}`).toBe(VALUES.indexOf(target));
    expect(result, `target ${target}`).toBe(search(VALUES, target));
  }
});

test("an unknown instruction is an error, not a silent skip", () => {
  expect(() => traceSearch([[0, "ffffffff", "?"]], VALUES, 3)).toThrow("Unsupported instruction");
});

test("every step highlights source and output in every language", () => {
  for (const [name, level] of Object.entries(LEVELS)) {
    for (const [statement, lines] of Object.entries(level.lines)) {
      const source = level.source.split("\n");
      expect(lines.every((line) => source[line - 1]?.trim()), `${name} ${statement}`).toBe(true);
      if (name !== "rust") {
        expect(level.rows.some((row) => lines.includes(row[3])), `${name} ${statement}`).toBe(true);
      }
    }
  }
});

test("stepping, switching language and changing the target", () => {
  render(<SearchLevels />);
  fireEvent.click(screen.getByRole("button", { name: "Step" }));
  screen.getByText("Halfway between 0 and 12 is 6.");
  fireEvent.click(screen.getByRole("radio", { name: "Python" }));
  const active = () => [...screen.getByRole("region", { name: "Python source" }).querySelectorAll("[data-active]")];
  expect(active().map((line) => line.textContent.trim())).toEqual(["mid = lo + (hi - lo) // 2"]);
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  screen.getByText("Start with all 12 values.");
  expect(screen.getByRole("button", { name: "Back" }).getAttribute("aria-disabled")).toBe("true");
});

test("run plays to the answer and stops", () => {
  vi.useFakeTimers();
  render(<SearchLevels />);
  fireEvent.click(screen.getByRole("button", { name: "Run" }));
  screen.getByRole("button", { name: "Pause" });
  for (let i = 0; i < 25; i++) act(() => vi.advanceTimersByTime(1000));
  screen.getByText("Found 62 at index 8 after 34 instructions.");
  screen.getByRole("button", { name: "Run" });
  vi.useRealTimers();
});

test("an agent can find every control by name", async () => {
  const { container } = render(<SearchLevels />);
  const labels = createAgent().snapshot().filter((e) => !e.offPage).map((e) => e.label);
  expect(labels.every(Boolean)).toBe(true);
  for (const label of ["Find", "Run", "Back", "Step", "Language"]) expect(labels).toContain(label);
  expect(within(container).getAllByRole("listitem")).toHaveLength(VALUES.length);
});
