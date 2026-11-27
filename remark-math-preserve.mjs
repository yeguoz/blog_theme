function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function findUnescapedDollar(str, fromIndex = 0) {
  for (let i = fromIndex; i < str.length; i++) {
    if (str[i] === "\\") {
      i++;
      continue;
    }
    if (str[i] === "$") {
      return i;
    }
  }
  return -1;
}

function processInlineMathInParent(parent, rawSource) {
  if (!Array.isArray(parent.children) || parent.children.length === 0) return;

  let i = 0;
  while (i < parent.children.length) {
    const child = parent.children[i];
    if (child.type !== "text" || !child.position) {
      i++;
      continue;
    }

    const openIdx = findUnescapedDollar(child.value, 0);
    if (openIdx === -1) {
      i++;
      continue;
    }

    // Skip display $$ inside inline scan
    if (child.value[openIdx + 1] === "$") {
      i++;
      continue;
    }

    // Inline math cannot start with whitespace immediately after $
    const nextChar = child.value[openIdx + 1];
    if (nextChar === " " || nextChar === "\t" || nextChar === "\n") {
      i++;
      continue;
    }

    const openOffset = child.position.start.offset + openIdx;

    // 1. Check for closing $ inside the same text node
    const sameNodeClose = findUnescapedDollar(child.value, openIdx + 1);
    if (
      sameNodeClose !== -1 &&
      sameNodeClose > openIdx + 1 &&
      child.value[sameNodeClose - 1] !== " " &&
      child.value[sameNodeClose + 1] !== "$"
    ) {
      const before = child.value.slice(0, openIdx);
      const latex = child.value.slice(openIdx + 1, sameNodeClose).trim();
      const after = child.value.slice(sameNodeClose + 1);

      if (latex) {
        const replacement = [];
        if (before) {
          replacement.push({
            type: "text",
            value: before,
            position: {
              start: { offset: child.position.start.offset },
              end: { offset: openOffset },
            },
          });
        }
        replacement.push({
          type: "html",
          value: `<span class="math-inline" data-math="${escapeHtml(latex)}">${escapeHtml(latex)}</span>`,
        });
        if (after) {
          replacement.push({
            type: "text",
            value: after,
            position: {
              start: { offset: child.position.start.offset + sameNodeClose + 1 },
              end: { offset: child.position.end.offset },
            },
          });
        }
        parent.children.splice(i, 1, ...replacement);
        i += before ? 2 : 1;
        continue;
      }
    }

    // 2. Check across sibling nodes (when _ or * caused emphasis nodes inside $...$)
    let closeChildIdx = -1;
    let closeLocalIdx = -1;
    for (let j = i + 1; j < parent.children.length; j++) {
      const sibling = parent.children[j];
      if (sibling.type === "inlineCode" || sibling.type === "link" || sibling.type === "image") {
        break;
      }
      if (sibling.type === "text" && sibling.position) {
        const idx = findUnescapedDollar(sibling.value, 0);
        if (idx !== -1 && sibling.value[idx + 1] !== "$") {
          closeChildIdx = j;
          closeLocalIdx = idx;
          break;
        }
      }
    }

    if (closeChildIdx !== -1 && rawSource) {
      const endNode = parent.children[closeChildIdx];
      const closeOffset = endNode.position.start.offset + closeLocalIdx;
      const latex = rawSource
        .slice(openOffset + 1, closeOffset)
        .replace(/^[ \t]*>[ \t]?/gm, "")
        .trim();

      if (latex && !latex.includes("\n\n")) {
        const before = child.value.slice(0, openIdx);
        const after = endNode.value.slice(closeLocalIdx + 1);
        const replacement = [];
        if (before) {
          replacement.push({
            type: "text",
            value: before,
            position: {
              start: { offset: child.position.start.offset },
              end: { offset: openOffset },
            },
          });
        }
        replacement.push({
          type: "html",
          value: `<span class="math-inline" data-math="${escapeHtml(latex)}">${escapeHtml(latex)}</span>`,
        });
        if (after) {
          replacement.push({
            type: "text",
            value: after,
            position: {
              start: { offset: closeOffset + 1 },
              end: { offset: endNode.position.end.offset },
            },
          });
        }
        parent.children.splice(i, closeChildIdx - i + 1, ...replacement);
        i += before ? 2 : 1;
        continue;
      }
    }

    i++;
  }
}

function walk(node, rawSource) {
  if (!node || !Array.isArray(node.children)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];

    // Display math block: paragraph whose raw source is $$...$$
    if (child.type === "paragraph" && child.position && rawSource) {
      const raw = rawSource
        .slice(child.position.start.offset, child.position.end.offset)
        .replace(/^[ \t]*>[ \t]?/gm, "")
        .trim();
      const blockMatch = raw.match(/^\$\$\s*\n?([\s\S]+?)\n?\s*\$\$$/);
      if (blockMatch && !blockMatch[1].includes("$$")) {
        const latex = blockMatch[1].trim();
        node.children[i] = {
          type: "html",
          value: `<div class="math-display not-prose my-5 overflow-x-auto text-center" data-math="${escapeHtml(latex)}">${escapeHtml(latex)}</div>`,
        };
        continue;
      }
    }

    if (
      child.type === "paragraph" ||
      child.type === "heading" ||
      child.type === "tableCell" ||
      child.type === "strong" ||
      child.type === "emphasis"
    ) {
      processInlineMathInParent(child, rawSource);
    }

    walk(child, rawSource);
  }
}

export function remarkMathPreserve() {
  return function (tree, file) {
    const rawSource = typeof file?.value === "string" ? file.value : String(file?.value ?? "");
    walk(tree, rawSource);
  };
}
