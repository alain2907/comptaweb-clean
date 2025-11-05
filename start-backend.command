#!/bin/bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend"
npm run start:dev > /dev/null 2>&1 &
echo "✅ Backend démarré en arrière-plan sur http://localhost:3001"
sleep 2
