import { useState } from "react";

export default function ReactReadingEstimator() {
  const [words, setWords] = useState(1200);
  const [wpm, setWpm] = useState(220);

  const minutes = Math.max(1, Math.ceil(words / wpm));
  const seconds = Math.round(((words % wpm) / wpm) * 60);

  return (
    <div className="not-prose my-6 p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-clay-100/80 dark:bg-clay-950/60 text-clay-600 dark:text-clay-400 border border-clay-200/80 dark:border-clay-800/70">
            React Island
          </span>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Reading Time Estimator
          </h3>
        </div>
        <span
          data-testid="react-estimate"
          className="text-sm font-mono font-semibold text-clay-600 dark:text-clay-400"
        >
          ~{minutes} min {seconds > 0 && words < wpm ? `(${seconds}s)` : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <label className="space-y-1.5 block">
          <div className="flex justify-between font-mono text-[var(--text-secondary)]">
            <span>Word count</span>
            <span data-testid="react-words">{words}</span>
          </div>
          <input
            type="range"
            min={200}
            max={5000}
            step={100}
            value={words}
            onChange={(e) => setWords(Number(e.target.value))}
            className="w-full accent-[var(--color-clay-500)] cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between font-mono text-[var(--text-secondary)]">
            <span>Reading speed (WPM)</span>
            <span data-testid="react-wpm">{wpm}</span>
          </div>
          <input
            type="range"
            min={120}
            max={400}
            step={20}
            value={wpm}
            onChange={(e) => setWpm(Number(e.target.value))}
            className="w-full accent-[var(--color-clay-500)] cursor-pointer"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {[500, 1200, 2500, 4000].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setWords(preset)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border transition-colors ${
              words === preset
                ? "border-clay-400 bg-clay-100/75 dark:bg-clay-950/60 text-clay-600 dark:text-clay-400 font-medium"
                : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
            }`}
          >
            {preset} words
          </button>
        ))}
      </div>
    </div>
  );
}
