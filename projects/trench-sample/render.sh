#!/usr/bin/env bash
# Render THE TRENCH v2 (173s, 1080x1920, 30fps)
# Requires: bun, hyperframes, ffmpeg
set -e
cd "$(dirname "$0")"
HYPERFRAMES_RENDER_DETACHED=1 bun x hyperframes render --quality delivery --output ../../output/trench-full-v2-raw.mp4
cd ../../output
ffmpeg -y -i trench-full-v2-raw.mp4 -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart trench-full-v2.mp4