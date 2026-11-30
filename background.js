const MENU_ID = "ig2tg-send";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID,
      title: "Send picture to Telegram",
      contexts: ["all"],
      documentUrlPatterns: ["https://www.instagram.com/*"]
    });
  });
});

function notify(tabId, text, ok) {
  chrome.tabs.sendMessage(tabId, { type: "IG2TG_TOAST", text, ok }, { frameId: 0 }).catch(() => {});
  if (ok === null) return;
  chrome.action.setBadgeBackgroundColor({ color: ok ? "#1f8f4d" : "#c0392b" });
  chrome.action.setBadgeText({ text: ok ? "OK" : "ERR" });
  setTimeout(() => chrome.action.setBadgeText({ text: "" }), 4000);
}

async function sendToTelegram(settings, target) {
  const res = await fetch(target.url, { credentials: "omit" });
  if (!res.ok) throw new Error("Could not download the picture (" + res.status + ")");
  const blob = await res.blob();

  const parts = [];
  if (settings.caption) parts.push(settings.caption);
  if (settings.includeUser !== false && target.user) parts.push("📸 " + target.user + " on Instagram");
  if (settings.includeLink && target.post) parts.push(target.post);
  const caption = parts.join("\n").slice(0, 1024);

  // Telegram photos max out at 10 MB. Anything bigger goes as a file.
  const asDocument = blob.size > 10 * 1024 * 1024;
  const form = new FormData();
  form.append("chat_id", settings.chatId);
  form.append(asDocument ? "document" : "photo", blob, "instagram.jpg");
  if (caption) form.append("caption", caption);

  const api = "https://api.telegram.org/bot" + settings.token + "/" + (asDocument ? "sendDocument" : "sendPhoto");
  const tg = await fetch(api, { method: "POST", body: form });
  const data = await tg.json().catch(() => ({}));
  if (!data.ok) throw new Error(data.description || "Telegram rejected the picture");
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab) return;

  const settings = await chrome.storage.local.get(["token", "chatId", "caption", "includeUser", "includeLink"]);
  if (!settings.token || !settings.chatId) {
    chrome.runtime.openOptionsPage();
    return;
  }

  let target = null;
  try {
    target = await chrome.tabs.sendMessage(tab.id, { type: "IG2TG_GET" }, { frameId: info.frameId || 0 });
  } catch (e) {
    // Tab was open before the extension was installed. Fall through.
  }
  if (!target && info.srcUrl && info.mediaType === "image") {
    target = { url: info.srcUrl, post: info.pageUrl };
  }
  if (!target || !target.url) {
    notify(tab.id, "No picture found there. Refresh the page and right click directly on the picture.", false);
    return;
  }

  notify(tab.id, "Sending to Telegram...", null);
  try {
    await sendToTelegram(settings, target);
    notify(tab.id, "Sent to Telegram", true);
  } catch (e) {
    notify(tab.id, e.message, false);
  }
});
