#!/bin/bash

# Démarrer le backend en arrière-plan
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend"
npm run start:dev > /dev/null 2>&1 &

# Attendre que le backend soit prêt
sleep 5

# Démarrer le frontend en arrière-plan et ouvrir le navigateur
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/frontend"
npm run dev > /dev/null 2>&1 &

# Attendre un peu puis ouvrir le navigateur
sleep 3
open http://localhost:5173
