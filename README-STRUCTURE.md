# Structure des dossiers de stockage

Cette application utilise des dossiers locaux pour stocker les données, garantissant que **toutes les données restent chez le client**, même en cas de déploiement du frontend sur Vercel.

## Dossiers de stockage

### 📂 `/backups`
**Sauvegardes automatiques de la base de données**
- Sauvegarde quotidienne à 2h du matin (si modifications détectées)
- Conservation des 7 dernières sauvegardes
- Format: `comptabilite-backup-YYYY-MM-DDTHH-MM-SS-MSSZ.sqlite`
- Accessible via: Menu Fichier > Sauvegarde & Restauration

### 📂 `/exports`
**Exports CSV des états comptables**
- Balance comptable
- Grand livre
- Journaux
- Déclarations de TVA
- Accessible via: Menu Fichier > Ouvrir le dossier des exports

### 📂 `/scripts`
**Scripts personnalisés de traitement**
- Scripts Python pour génération d'écritures
- Fichiers de configuration CSV
- Accessible via: Menu Fichier > Ouvrir le dossier des scripts

### 📂 `/uploads`
**Imports et fichiers téléversés**
- Fichiers FEC importés
- Documents de référence
- Déclarations TVA automatiques
- Accessible via: Menu Fichier > Ouvrir le dossier des imports (uploads)

## Configuration

Ces chemins sont configurables dans le fichier `.env` du backend :

```env
BACKUPS_DIR=/Users/alainnataf/Dropbox/LOGICIEL COMPTA/backups
EXPORTS_DIR=/Users/alainnataf/Dropbox/LOGICIEL COMPTA/exports
SCRIPTS_DIR=/Users/alainnataf/Dropbox/LOGICIEL COMPTA/scripts
UPLOADS_DIR=/Users/alainnataf/Dropbox/LOGICIEL COMPTA/uploads
```

## Architecture de déploiement

```
┌─────────────────────────────────────────────────┐
│           Frontend (Vercel)                      │
│  Interface utilisateur hébergée dans le cloud   │
└─────────────────┬───────────────────────────────┘
                  │ API calls
                  ↓
┌─────────────────────────────────────────────────┐
│      Backend (Machine locale du client)         │
│  - Base de données SQLite                       │
│  - Accès aux dossiers locaux                    │
│  - Sauvegardes automatiques                     │
└─────────────────┬───────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────┐
│   Stockage local (Dropbox/Machine client)       │
│  - /backups    (sauvegardes)                    │
│  - /exports    (exports CSV)                    │
│  - /scripts    (scripts personnalisés)          │
│  - /uploads    (imports et documents)           │
│  - /data       (base de données SQLite)         │
└─────────────────────────────────────────────────┘
```

## Sécurité et confidentialité

✅ **Toutes les données comptables restent sur la machine du client**
✅ Aucune donnée sensible n'est stockée sur Vercel
✅ Les sauvegardes sont créées automatiquement en local
✅ L'accès aux dossiers se fait via des chemins absolus configurables

## Synchronisation Dropbox (optionnel)

Si les dossiers sont placés dans Dropbox (comme dans la configuration actuelle), les données sont automatiquement synchronisées entre plusieurs machines du client, offrant:
- Sauvegarde cloud automatique
- Accès multi-machines
- Historique des versions
