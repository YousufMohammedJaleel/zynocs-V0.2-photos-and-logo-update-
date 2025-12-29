#!/bin/bash
PROJECT_PATH="/Users/yousuf/Documents/websites/zynocs---future-tech-solutions"

osascript <<EOF
tell application "Terminal"
    activate
    -- Start Backend
    do script "echo 'Initializing Backend...'; cd \"$PROJECT_PATH/backend\"; [ ! -f .env ] && cp .env.example .env; npm install; npm run dev"
    
    -- Start Frontend
    do script "echo 'Initializing Frontend...'; cd \"$PROJECT_PATH\"; npm install; npm run dev"
end tell
EOF
