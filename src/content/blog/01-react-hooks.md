---
title: "React Hooks in Practice: Patterns That Scale"
pubDate: 2025-06-01
updatedDate: 2025-06-18
description: "Common hook patterns for state, effects, and performance in modern React apps."
author: "Yeguo"
category: "Frontend"
tags: ["react", "hooks", "state", "performance"]
order: 1
pinned: true
draft: false
---

Modern React apps live or die by how predictable their state and effects are. Below are practical patterns that keep your components readable and scalable.

## 1. Start with a data-driven state model

Keep state shape close to the UI needs, but avoid mixing derived values into state.

```tsx
type Filters = {
  query: string;
  tag: string | null;
};

const [filters, setFilters] = useState<Filters>({ query: "", tag: null });
const filtered = useMemo(() => applyFilters(data, filters), [data, filters]);
```

## 2. Use `useEffect` for synchronization, not derivation

Only run effects for I/O or subscriptions. For derived values, prefer `useMemo`.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${filters.query}`, { signal: controller.signal });
  return () => controller.abort();
}, [filters.query]);
```

## 3. Build reusable logic with custom hooks

Custom hooks help you encapsulate the “shape” of complex UI logic.

```tsx
function useDebouncedValue<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
```

## 4. Keep performance predictable

- Memoize expensive computations.
- Avoid re-creating callback props on every render.
- Batch state updates when possible.

> [!TIP]
> Use the React DevTools Profiler to find real bottlenecks before optimizing.

> [!NOTE] Complexity Intuition
> For a component tree with $N$ nodes, memoizing expensive derivations reduces recomputation cost from $O(N \cdot k)$ to amortized $O(1)$ on unchanged inputs:
>
> $$
> T_{\text{render}} = T_{\text{diff}}(N) + \sum_{i=1}^{m} \mathbb{I}[\Delta_i \neq 0] \cdot c_i
> $$

## Reference Flow

```mermaid
flowchart LR
  UI[User Input] --> State[Update State]
  State --> Memo[Derived Data]
  Memo --> Render[Render UI]
  Render --> UI
```
