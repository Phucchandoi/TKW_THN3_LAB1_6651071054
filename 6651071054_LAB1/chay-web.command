#!/bin/bash
cd "$(dirname "$0")"
echo "Dang chay web tai http://localhost:8000 (Ctrl+C de tat)"
(sleep 1; (open http://localhost:8000 || xdg-open http://localhost:8000) >/dev/null 2>&1) &
python3 -m http.server 8000
