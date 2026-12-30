// Minimal markdown → HTML for study notes (offline-friendly, no external deps).
// PDF links are stripped (plain text only) per app policy.

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isPdfHref(href) {
  return /\.pdf(\?|#|$)/i.test(href || "");
}

function inlineMd(text) {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const h = href.trim();
    if (isPdfHref(h)) return escapeHtml(label);
    if (/^https?:\/\//i.test(h)) {
      return `<a href="${escapeHtml(h)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
    }
    return escapeHtml(label);
  });
  return s;
}

/** @param {string} md */
function renderMarkdownToHtml(md) {
  if (!md) return "";
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let inCode = false;
  let codeBuf = [];
  let listType = null;

  const flushList = () => {
    if (listType) {
      out.push(listType === "ol" ? "</ol>" : "</ul>");
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) {
      flushList();
      if (inCode) {
        out.push(`<pre><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
        codeBuf = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }

    const h6 = line.match(/^######\s+(.+)/);
    const h5 = line.match(/^#####\s+(.+)/);
    const h4 = line.match(/^####\s+(.+)/);
    const h3 = line.match(/^###\s+(.+)/);
    const h2 = line.match(/^##\s+(.+)/);
    const h1 = line.match(/^#\s+(.+)/);
    const ul = line.match(/^[-*]\s+(.+)/);
    const ol = line.match(/^\d+\.\s+(.+)/);

    if (h1) {
      flushList();
      out.push(`<h1>${inlineMd(h1[1])}</h1>`);
    } else if (h2) {
      flushList();
      out.push(`<h2>${inlineMd(h2[1])}</h2>`);
    } else if (h3) {
      flushList();
      out.push(`<h3>${inlineMd(h3[1])}</h3>`);
    } else if (h4) {
      flushList();
      out.push(`<h4>${inlineMd(h4[1])}</h4>`);
    } else if (h5) {
      flushList();
      out.push(`<h5>${inlineMd(h5[1])}</h5>`);
    } else if (h6) {
      flushList();
      out.push(`<h6>${inlineMd(h6[1])}</h6>`);
    } else if (ul) {
      if (listType !== "ul") {
        flushList();
        out.push("<ul>");
        listType = "ul";
      }
      out.push(`<li>${inlineMd(ul[1])}</li>`);
    } else if (ol) {
      if (listType !== "ol") {
        flushList();
        out.push("<ol>");
        listType = "ol";
      }
      out.push(`<li>${inlineMd(ol[1])}</li>`);
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      out.push(`<p>${inlineMd(line)}</p>`);
    }
  }
  flushList();
  if (inCode && codeBuf.length) {
    out.push(`<pre><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
  }
  return out.join("\n");
}

window.wbpscRenderMarkdown = renderMarkdownToHtml;