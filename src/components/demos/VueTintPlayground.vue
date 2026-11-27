<script setup lang="ts">
import { computed, ref } from "vue";

const opacity = ref(20);
const radius = ref(12);
const copied = ref(false);

const cssSnippet = computed(
  () =>
    `background: color-mix(in oklab, var(--color-clay-500) ${opacity.value}%, transparent);\nborder-radius: ${radius.value}px;`,
);

async function copyCss() {
  try {
    await navigator.clipboard.writeText(cssSnippet.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div
    class="not-prose my-6 p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4"
  >
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span
          class="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25"
        >
          Vue Island
        </span>
        <h3 class="text-sm font-semibold text-[var(--text-primary)]">
          Tint & Radius Playground
        </h3>
      </div>

      <button
        type="button"
        @click="copyCss"
        class="px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
      >
        {{ copied ? "Copied!" : "Copy CSS" }}
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      <div class="space-y-3 text-xs">
        <label class="space-y-1 block">
          <div class="flex justify-between font-mono text-[var(--text-secondary)]">
            <span>Accent tint</span>
            <span data-testid="vue-opacity">{{ opacity }}%</span>
          </div>
          <input
            v-model.number="opacity"
            type="range"
            min="5"
            max="80"
            step="5"
            class="w-full accent-[var(--color-clay-500)] cursor-pointer"
          />
        </label>

        <label class="space-y-1 block">
          <div class="flex justify-between font-mono text-[var(--text-secondary)]">
            <span>Border radius</span>
            <span data-testid="vue-radius">{{ radius }}px</span>
          </div>
          <input
            v-model.number="radius"
            type="range"
            min="0"
            max="24"
            step="2"
            class="w-full accent-[var(--color-clay-500)] cursor-pointer"
          />
        </label>
      </div>

      <div class="flex flex-col items-center justify-center p-4 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]">
        <div
          data-testid="vue-preview"
          class="px-5 py-3 text-xs font-mono font-medium text-[var(--text-primary)] border border-clay-400/50 transition-all duration-150"
          :style="{
            background: `color-mix(in oklab, var(--color-clay-500) ${opacity}%, transparent)`,
            borderRadius: `${radius}px`,
          }"
        >
          Preview Chip
        </div>
      </div>
    </div>
  </div>
</template>
