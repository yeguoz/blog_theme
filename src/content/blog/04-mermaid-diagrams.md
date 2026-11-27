---
title: "Mermaid.js Syntax Showcase"
pubDate: 2025-06-15
description: "A full compatibility test for Mermaid.js v11 diagrams including xychart-beta, flowchart, sequence, state, mindmap, kanban, and more."
author: "Yeguo"
category: "Frontend"
tags: ["mermaid", "markdown", "diagrams"]
order: 4
draft: false
---

This post verifies rendering support across major Mermaid.js v11 diagram syntaxes in both light and dark themes.

## 1. XY Chart (`xychart-beta`)

```mermaid
xychart-beta
    title "Monthly API Traffic & Latency"
    x-axis [Jan, Feb, Mar, Apr, May, Jun]
    y-axis "Requests (k)" 0 --> 120
    bar [42, 58, 65, 81, 96, 112]
    line [35, 50, 62, 74, 88, 105]
```

## 2. Flowchart with Frontmatter (`flowchart`)

```mermaid
---
title: Build & Deploy Pipeline
---
flowchart LR
    A[Git Push] --> B{CI Tests}
    B -->|Pass| C[Astro Build]
    B -->|Fail| D[Notify Author]
    C --> E[(Static CDN)]
```

## 3. Sequence Diagram (`sequenceDiagram`)

```mermaid
sequenceDiagram
    participant Browser
    participant Edge
    participant Origin
    Browser->>Edge: GET /posts/04-mermaid-diagrams
    alt Cache Hit
        Edge-->>Browser: 200 OK (HTML)
    else Cache Miss
        Edge->>Origin: Fetch Static Page
        Origin-->>Edge: HTML + Assets
        Edge-->>Browser: 200 OK (Cached)
    end
```

## 4. State Diagram (`stateDiagram-v2`)

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Fetching: Load Post
    Fetching --> Rendered: Mermaid Ready
    Fetching --> Fallback: CDN Error
    Rendered --> Rendered: Toggle Theme
    Rendered --> [*]
```

## 5. Class Diagram (`classDiagram`)

```mermaid
classDiagram
    class Post {
        +string slug
        +string title
        +Date pubDate
        +render() HTML
    }
    class MermaidDiagram {
        +string source
        +render(theme) SVG
    }
    Post "1" --> "*" MermaidDiagram : contains
```

## 6. ER Diagram (`erDiagram`)

```mermaid
erDiagram
    POST ||--o{ TAG : tagged_with
    CATEGORY ||--o{ POST : groups
    POST {
        string slug PK
        string title
        date pubDate
    }
    TAG {
        string name PK
    }
    CATEGORY {
        string name PK
    }
```

## 7. Gantt Chart (`gantt`)

```mermaid
gantt
    title Theme Upgrade Plan
    dateFormat  YYYY-MM-DD
    section Core
    Upgrade Mermaid v11   :done,    m1, 2025-06-01, 2d
    Theme Re-render Hook  :active,  m2, after m1, 2d
    section Verification
    Diagram Gallery Post  :         m3, after m2, 1d
```

## 8. Pie Chart (`pie`)

```mermaid
pie showData
    title Blog Post Categories
    "Frontend" : 45
    "Backend" : 30
    "Database" : 25
```

## 9. Mindmap (`mindmap`)

```mermaid
mindmap
  root((Blog Theme))
    Writing
      Markdown
      Code Copy
      Reading Time
    Diagrams
      Flowchart
      XY Chart
      Mind Map
      Kanban
    Navigation
      TOC
      Floating Nav
```

## 10. Timeline (`timeline`)

```mermaid
timeline
    title Frontend Rendering Evolution
    2022 : Static Markdown : Basic Code Blocks
    2024 : Astro Content Collections : Shiki Highlighting
    2025 : Mermaid v11 : Dynamic Theme Sync
```

## 11. Quadrant Chart (`quadrantChart`)

```mermaid
quadrantChart
    title Documentation Tooling Matrix
    x-axis Low Setup --> High Setup
    y-axis Low Expressiveness --> High Expressiveness
    quadrant-1 Power Tools
    quadrant-2 Sweet Spot
    quadrant-3 Minimal
    quadrant-4 Heavyweight
    Mermaid: [0.25, 0.85]
    Plain ASCII: [0.1, 0.3]
    Custom D3: [0.85, 0.92]
```

## 12. Git Graph (`gitGraph`)

```mermaid
gitGraph
    commit id: "init"
    branch feat/floating-nav
    commit id: "add FloatingNav"
    checkout main
    merge feat/floating-nav
    branch feat/mermaid-v11
    commit id: "upgrade mermaid@11"
    commit id: "add 04 showcase"
    checkout main
    merge feat/mermaid-v11
```

## 13. User Journey (`journey`)

```mermaid
journey
    title Reader Experience
    section Discovery
      Open homepage: 5: Reader
      Pick an article: 4: Reader
    section Reading
      Inspect diagrams: 5: Reader
      Toggle dark mode: 5: Reader
      Jump back to top: 5: Reader
```

## 14. Sankey (`sankey-beta`)

```mermaid
sankey-beta

Organic Search,Homepage,45
Organic Search,Posts,35
Social,Posts,20
Homepage,Posts,38
Posts,Tags,18
```

## 15. Kanban (`kanban`)

```mermaid
kanban
    todo[Backlog]
        t1[RSS Feed]
    doing[In Progress]
        t2[Mermaid v11 Support]
    done[Done]
        t3[Floating Quick Nav]
        t4[Reading Time]
```

## 16. Block Diagram (`block-beta`)

```mermaid
block-beta
    columns 3
    Markdown["Markdown (.md)"] space Astro["Astro Build"]
    space:3
    Shiki["Shiki Code"] Mermaid["Mermaid v11"] HTML["Static HTML"]
    Markdown --> Astro
    Astro --> Shiki
    Astro --> Mermaid
    Mermaid --> HTML
```

## 17. Packet Diagram (`packet-beta`)

```mermaid
packet-beta
    0-7: "Version"
    8-15: "Flags"
    16-31: "Payload Length"
    32-63: "Sequence ID"
```

## 18. Architecture (`architecture-beta`)

```mermaid
architecture-beta
    group edge(cloud)[Edge Layer]
    service cdn(internet)[CDN] in edge
    service site(server)[Static Astro Site] in edge
    service mermaid(disk)[Mermaid ESM CDN] in edge

    cdn:R -- L:site
    site:R -- L:mermaid
```
