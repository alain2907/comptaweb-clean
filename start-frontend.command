#!/bin/bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/frontend"
npm run dev > /dev/null 2>&1 &
sleep 3
open http://localhost:3000
echo "✅ Frontend démarré sur http://localhost:3000"
