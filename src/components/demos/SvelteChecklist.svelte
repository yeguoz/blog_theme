<script lang="ts">
  interface TaskItem {
    id: number;
    text: string;
    done: boolean;
  }

  let items = $state<TaskItem[]>([
    { id: 1, text: "Check frontmatter title, date, and tags", done: true },
    { id: 2, text: "Preview light & dark color palettes", done: true },
    { id: 3, text: "Verify Mermaid diagrams and KaTeX formulas", done: false },
    { id: 4, text: "Set draft: false before shipping", done: false },
  ]);

  let draftText = $state("");

  const completedCount = $derived(items.filter((item) => item.done).length);
  const percent = $derived(
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0,
  );

  function toggleItem(id: number) {
    items = items.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item,
    );
  }

  function addItem(e: Event) {
    e.preventDefault();
    const text = draftText.trim();
    if (!text) return;
    items = [...items, { id: Date.now(), text, done: false }];
    draftText = "";
  }
</script>

<div
  class="not-prose my-6 p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4"
>
  <div class="flex items-center justify-between gap-2">
    <div class="flex items-center gap-2">
      <span
        class="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-500/25"
      >
        Svelte Island
      </span>
      <h3 class="text-sm font-semibold text-[var(--text-primary)]">
        Pre-Publish Checklist
      </h3>
    </div>

    <span
      data-testid="svelte-progress"
      class="text-xs font-mono text-clay-600 dark:text-clay-400 font-semibold"
    >
      {completedCount}/{items.length} ({percent}%)
    </span>
  </div>

  <div class="h-1.5 w-full rounded-full bg-[var(--bg-page)] overflow-hidden">
    <div
      class="h-full rounded-full bg-clay-500 dark:bg-clay-400 transition-all duration-300"
      style={`width: ${percent}%`}
    ></div>
  </div>

  <ul class="space-y-1.5 text-xs">
    {#each items as item (item.id)}
      <li>
        <button
          type="button"
          onclick={() => toggleItem(item.id)}
          class="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-left cursor-pointer hover:bg-[var(--bg-surface-hover)] transition-colors"
        >
          <span
            class={`inline-flex items-center justify-center w-4 h-4 rounded border text-[10px] shrink-0 transition-colors ${
              item.done
                ? "bg-clay-500 border-clay-500 text-white"
                : "border-[var(--border-subtle)] bg-[var(--bg-page)]"
            }`}
            aria-hidden="true"
          >
            {item.done ? "✓" : ""}
          </span>
          <span
            class={item.done
              ? "line-through text-[var(--text-muted)]"
              : "text-[var(--text-primary)]"}
          >
            {item.text}
          </span>
        </button>
      </li>
    {/each}
  </ul>

  <form onsubmit={addItem} class="flex gap-2">
    <input
      type="text"
      bind:value={draftText}
      placeholder="Add a checklist item..."
      class="flex-1 px-3 py-1.5 rounded-lg text-xs border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-clay-400"
    />
    <button
      type="submit"
      class="px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer bg-clay-500 hover:bg-clay-600 text-white transition-colors"
    >
      Add
    </button>
  </form>
</div>
