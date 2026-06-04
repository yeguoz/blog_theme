---
title: "React Hooks in Practice: Patterns That Scale"
pubDate: 2025-06-01
description: "Common hook patterns for state, effects, and performance in modern React apps."
author: "Yeguo"
category: "Frontend"
tags: ["react", "hooks", "state", "performance"]
order: 1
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

> **Tip:** Use the React DevTools Profiler to find real bottlenecks before optimizing.

## Reference Flow

```mermaid
flowchart LR
  UI[User Input] --> State[Update State]
  State --> Memo[Derived Data]
  Memo --> Render[Render UI]
  Render --> UI
```
