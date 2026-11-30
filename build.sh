#!/usr/bin/env bash
# Builds the release packages into dist/.
#   ChannelSender.zip          Chrome, Edge, Brave, Opera, Vivaldi (unzip, then Load unpacked)
#   ChannelSender-chrome.zip   same files, named for Chrome users
#   ChannelSender-edge.zip     same files, named for Edge users
set -euo pipefail
cd "$(dirname "$0")"
FILES="background.js content.js options.html options.js icons"
OUT=dist; TMP=$(mktemp -d)
mkdir -p "$OUT"
rm -f "$OUT"/ChannelSender*.zip

mkdir "$TMP/channel-sender"
cp -r $FILES manifest.json "$TMP/channel-sender/"
(cd "$TMP" && zip -qr -X pkg.zip channel-sender)
for n in ChannelSender ChannelSender-chrome ChannelSender-edge; do cp "$TMP/pkg.zip" "$OUT/$n.zip"; done

rm -r "$TMP"
ls -l "$OUT"
