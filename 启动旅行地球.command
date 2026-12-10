#!/bin/bash
cd "$(dirname "$0")"
PORT=8765

# If port is already serving, just open browser
if lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  open "http://127.0.0.1:$PORT"
  exit 0
fi

echo "🌍 正在启动「星辰旅图 · 世界旅行点亮地球」..."
echo "   地址: http://127.0.0.1:$PORT"
echo "   （保持此窗口打开即可持续使用；按 Ctrl + C 可关闭）"
(sleep 1 && open "http://127.0.0.1:$PORT") &
python3 -m http.server $PORT --bind 127.0.0.1
