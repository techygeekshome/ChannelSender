<div align="center">

<img src="https://raw.githubusercontent.com/techygeekshome/ChannelSender/main/icons/icon128.png" alt="Channel Sender for Instagram logo" width="96" height="96">

# Channel Sender for Instagram

**Right click a picture on Instagram and send it straight to your Telegram channel.**

[![Version](https://img.shields.io/github/v/release/techygeekshome/ChannelSender?label=version&color=4c9bff)](https://github.com/techygeekshome/ChannelSender/releases)
[![Platform](https://img.shields.io/badge/browser-Chrome%20%7C%20Edge-0078d4)](#%EF%B8%8F-download--install)
[![License](https://img.shields.io/badge/license-GPL--3.0-3fb950)](LICENSE)
[![Made by TechyGeeksHome](https://img.shields.io/badge/made%20by-TechyGeeksHome-b191f2)](https://techygeekshome.info)
[![Support on Ko-fi](https://img.shields.io/badge/support-Ko--fi-ff5e5b)](https://ko-fi.com/techygeekshome)

[Download](#%EF%B8%8F-download--install) · [Features](#-what-it-does) · [Set up](#-set-up) · [Privacy](#-privacy) · [Full guide](https://techygeekshome.info/browser-extensions/channel-sender/) · [License](#-license)

</div>

---

See a picture on Instagram that belongs in your Telegram channel? Right click it, choose **Send picture to Telegram**, and it is posted there a second later. No downloading, no switching apps, no uploading.

The full guide, with every step explained, is on [TechyGeeksHome](https://techygeekshome.info/browser-extensions/channel-sender/).

## 📸 Screenshots

<p float="left">
  <img src="https://raw.githubusercontent.com/techygeekshome/ChannelSender/main/screenshots/channel-sender-settings.jpg" width="70%" />
</p>

## ✨ What it does

- **One right click.** Works on the feed, on profiles, on opened posts and inside slideshows.
- **Best quality.** Sends the largest version of the picture Instagram has loaded.
- **Credits the poster.** Adds the Instagram username to the caption, so your channel shows where the picture came from.
- **Your own caption.** Add a fixed line of text to every picture, and the link to the original post if you want it.
- **Tells you what happened.** A green tick when the picture lands, or a red message with the reason if it does not.

Reels and videos are sent as their cover picture, not as the video.

## ⬇️ Download & install

Pick the download from the [latest release](https://github.com/techygeekshome/ChannelSender/releases/latest).

| Browser | Download |
|---|---|
| Chrome, Brave, Opera, Vivaldi | `ChannelSender-chrome.zip` |
| Microsoft Edge | `ChannelSender-edge.zip` |

`ChannelSender.zip` is the same package as the Chrome and Edge downloads.

1. Unzip the download somewhere you'll keep it.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the `channel-sender` folder.

### Build it yourself

Run `./build.sh` to make every package in `dist/`.

## 🔧 Set up

Channel Sender posts through a Telegram bot that you own. It takes about two minutes, once.

1. In Telegram, open a chat with **@BotFather**, send `/newbot` and follow the questions. It gives you a bot token.
2. Add your new bot to your channel as an **admin** with permission to post messages.
3. Click the Channel Sender icon in your browser. Paste the bot token, and enter your channel as `@yourchannel` (or its `-100...` ID for a private channel).
4. Click **Send test message**. If the message shows up in your channel, you are done.

## 🧭 How to use

1. Open Instagram and find a picture.
2. Right click the picture and choose **Send picture to Telegram**.
3. Watch for the green tick in the corner of the page.

If you installed Channel Sender while Instagram was already open, refresh the page once first.

## 🔒 Privacy

Channel Sender has no account, no analytics and no server of its own. The picture goes from Instagram's servers, through your browser, to Telegram's official bot API, and nowhere else. Your bot token and settings are stored only in your own browser.

## ☕ Support

Channel Sender for Instagram is free and always will be. If it saved you some time, you can [buy us a coffee on Ko-fi](https://ko-fi.com/techygeekshome). Welcome, but never expected.

## 🐛 Support & contributing

Found a bug or have a request? [Open an issue](https://github.com/techygeekshome/ChannelSender/issues) or [get in touch](https://techygeekshome.info/contact/). Pull requests are welcome.

## 📄 License

GPL-3.0. Free for everyone, including commercial use.

Channel Sender is an independent tool made by [TechyGeeksHome](https://techygeekshome.info). It is not affiliated with, endorsed by or connected to Instagram, Meta or Telegram. The pictures you send still belong to the people who made them. Only share what you have the right to share.

© 2026 TechyGeeksHome.

---

<div align="center">

Made with ❤️ by [**TechyGeeksHome**](https://techygeekshome.info)

[Website](https://techygeekshome.info) · [YouTube](https://www.youtube.com/channel/UCtEuFj1SMLiuRoucD1hv8dA) · [X](https://x.com/TechyGeeks1) · [Instagram](https://www.instagram.com/andrewarmstrongtgh/)

</div>
