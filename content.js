// Remembers the picture under the cursor at the moment of the right click.
// Instagram covers its images with transparent layers, so Chrome's own
// "image" context menu never sees them. We look through the layers instead.

let lastTarget = null;

function bestSrc(img) {
  let best = img.currentSrc || img.src || "";
  let bestWidth = 0;
  if (img.srcset) {
    for (const part of img.srcset.split(/,\s+/)) {
      const [url, size] = part.trim().split(/\s+/);
      const width = parseInt(size, 10) || 0;
      if (url && width > bestWidth) {
        bestWidth = width;
        best = url;
      }
    }
  }
  return best;
}

function findPostLink(el) {
  const article = el.closest("article");
  const link = article && article.querySelector('a[href*="/p/"], a[href*="/reel/"]');
  if (link) return link.href.split("?")[0];
  const self = el.closest('a[href*="/p/"], a[href*="/reel/"]');
  if (self) return self.href.split("?")[0];
  return location.href.split("?")[0];
}

const RESERVED = new Set([
  "p", "reel", "reels", "explore", "stories", "direct", "accounts", "tv", "about",
  "legal", "developer", "challenge", "emails", "press", "api", "web", "locations",
  "tags", "graphql", "privacy", "terms", "session", "ads", "your_activity"
]);

function usernameFromPath(path) {
  const story = path.match(/^\/stories\/([A-Za-z0-9._]+)\//);
  if (story && story[1] !== "highlights") return story[1];
  const first = path.match(/^\/([A-Za-z0-9._]+)(\/|$)/);
  if (first && !RESERVED.has(first[1].toLowerCase())) return first[1];
  return "";
}

function firstProfileLink(root) {
  if (!root) return "";
  for (const a of root.querySelectorAll("a[href]")) {
    let path;
    try {
      const u = new URL(a.href);
      if (u.hostname !== location.hostname) continue;
      path = u.pathname;
    } catch (e) {
      continue;
    }
    // Only plain profile links (/name/) or story links count here.
    if (/^\/[A-Za-z0-9._]+\/?$/.test(path) || path.startsWith("/stories/")) {
      const name = usernameFromPath(path);
      if (name) return name;
    }
  }
  return "";
}

function findUsername(el) {
  // 1. Feed post or opened post: the poster's link sits at the top of it.
  const box = el.closest("article") || el.closest('[role="dialog"]');
  const fromBox = firstProfileLink(box);
  if (fromBox) return fromBox;
  // 2. Profile grid or story: the address bar holds the username.
  const fromUrl = usernameFromPath(location.pathname);
  if (fromUrl) return fromUrl;
  // 3. Standalone post page.
  return firstProfileLink(document.querySelector("main"));
}

document.addEventListener(
  "contextmenu",
  (e) => {
    lastTarget = null;
    const x = e.clientX;
    const y = e.clientY;
    const underCursor = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 40 && r.height > 40 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    };

    // Topmost first, so a picture in an opened post wins over the page behind it.
    const stack = document.elementsFromPoint(x, y);
    let img = stack.find((el) => el.tagName === "IMG" && underCursor(el)) || null;
    let video = stack.find((el) => el.tagName === "VIDEO") || null;

    // Slideshow pictures can be invisible to the lookup above (click-through
    // styling), so also search outwards from the element that was clicked.
    if (!img) {
      for (let node = e.target; node && node !== document.body; node = node.parentElement) {
        if (!node.querySelectorAll) continue;
        let area = 0;
        for (const el of node.querySelectorAll("img")) {
          if (!underCursor(el)) continue;
          const r = el.getBoundingClientRect();
          if (r.width * r.height > area) {
            area = r.width * r.height;
            img = el;
          }
        }
        if (!video) {
          video = Array.from(node.querySelectorAll("video")).find(underCursor) || null;
        }
        if (img || (node.matches && node.matches('article, [role="dialog"]'))) break;
      }
    }

    if (img && bestSrc(img)) {
      lastTarget = { url: bestSrc(img), post: findPostLink(img), user: findUsername(img), alt: img.alt || "" };
      return;
    }

    // Reels and videos: fall back to the cover frame if there is one.
    if (video && video.poster) {
      lastTarget = { url: video.poster, post: findPostLink(video), user: findUsername(video), alt: "" };
    }
  },
  true
);

function toast(text, ok) {
  if (window.top !== window) return;
  const old = document.getElementById("ig2tg-toast");
  if (old) old.remove();
  const box = document.createElement("div");
  box.id = "ig2tg-toast";
  const pending = ok === null || ok === undefined;
  box.textContent = (pending ? "⏳ " : ok ? "✅ " : "❌ ") + text;
  box.style.cssText = [
    "position:fixed",
    "inset:auto",
    "margin:0",
    "border:0",
    "right:20px",
    "bottom:20px",
    "z-index:2147483647",
    "padding:12px 16px",
    "border-radius:10px",
    "font:14px/1.4 system-ui,sans-serif",
    "color:#fff",
    "max-width:340px",
    "box-shadow:0 6px 24px rgba(0,0,0,.35)",
    "background:" + (pending ? "#34495e" : ok ? "#1f8f4d" : "#c0392b")
  ].join(";");
  document.documentElement.appendChild(box);
  // Opened posts sit in the browser's top layer and would cover a normal
  // element, so the message goes into the top layer as well.
  try {
    box.setAttribute("popover", "manual");
    box.showPopover();
  } catch (e) {}
  setTimeout(() => box.remove(), pending ? 20000 : ok ? 2500 : 7000);
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "IG2TG_GET") {
    sendResponse(lastTarget);
  } else if (msg.type === "IG2TG_TOAST") {
    toast(msg.text, msg.ok);
  }
});
