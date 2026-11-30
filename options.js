const $ = (id) => document.getElementById(id);

function read() {
  return {
    token: $("token").value.trim(),
    chatId: $("chatId").value.trim(),
    caption: $("caption").value.trim(),
    includeUser: $("includeUser").checked,
    includeLink: $("includeLink").checked
  };
}

function status(text, ok) {
  $("status").textContent = (ok ? "✅ " : "❌ ") + text;
}

chrome.storage.local.get(["token", "chatId", "caption", "includeUser", "includeLink"]).then((s) => {
  $("includeUser").checked = s.includeUser !== false;
  $("token").value = s.token || "";
  $("chatId").value = s.chatId || "";
  $("caption").value = s.caption || "";
  $("includeLink").checked = !!s.includeLink;
});

$("save").addEventListener("click", async () => {
  const s = read();
  if (!s.token || !s.chatId) return status("Bot token and channel are both needed.", false);
  await chrome.storage.local.set(s);
  status("Saved", true);
});

$("test").addEventListener("click", async () => {
  const s = read();
  if (!s.token || !s.chatId) return status("Bot token and channel are both needed.", false);
  await chrome.storage.local.set(s);
  try {
    const res = await fetch("https://api.telegram.org/bot" + s.token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: s.chatId, text: "✅ Channel Sender is connected." })
    });
    const data = await res.json();
    if (data.ok) status("Test message sent. Check the channel.", true);
    else status(data.description || "Telegram rejected it.", false);
  } catch (e) {
    status(e.message, false);
  }
});
