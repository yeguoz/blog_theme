const CALLOUT_META = {
  note: {
    label: "Note",
    icon: `<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  },
  tip: {
    label: "Tip",
    icon: `<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
  },
  important: {
    label: "Important",
    icon: `<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v4"/><path d="M12 14h.01"/></svg>`,
  },
  warning: {
    label: "Warning",
    icon: `<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  },
  caution: {
    label: "Caution",
    icon: `<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
  },
};

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function transformNode(node) {
  if (!node || !Array.isArray(node.children)) return;

  for (const child of node.children) {
    if (child.type === "blockquote" && Array.isArray(child.children) && child.children.length > 0) {
      const first = child.children[0];
      if (first?.type === "paragraph" && Array.isArray(first.children) && first.children[0]?.type === "text") {
        const textNode = first.children[0];
        const match = textNode.value.match(
          /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]+([^\r\n]*))?(?:\r?\n)?/i,
        );
        if (match) {
          const type = match[1].toLowerCase();
          const customTitle = match[2]?.trim();
          const meta = CALLOUT_META[type];

          textNode.value = textNode.value.slice(match[0].length);
          if (!textNode.value) {
            first.children.shift();
          }
          if (first.children.length === 0) {
            child.children.shift();
          }

          const titleHtml = customTitle
            ? `<div class="callout-title">${meta.icon}<span>${escapeHtml(customTitle)}</span></div>`
            : `<div class="callout-title">${meta.icon}<span data-i18n="callout.${type}">${meta.label}</span></div>`;

          child.data = {
            ...(child.data || {}),
            hName: "aside",
            hProperties: {
              className: ["callout", `callout-${type}`],
            },
          };

          child.children.unshift({
            type: "html",
            value: titleHtml,
          });
        }
      }
    }

    transformNode(child);
  }
}

export function remarkCallouts() {
  return function (tree) {
    transformNode(tree);
  };
}
