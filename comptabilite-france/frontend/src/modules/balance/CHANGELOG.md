# Changelog - Module Balance

## [1.0.0] - 2025-11-18

### Ajouté
- **Page Balance** : Affichage balance comptable en page pleine
- **Filtres avancés** :
  - Période (date début / date fin)
  - Classe de comptes (1-7)
  - Plage de comptes (du compte X au compte Y)
- **Export CSV** : Export de la balance avec totaux
- **Navigation** : Clic sur un compte → Redirection vers `/comptes/[numero]`
- **Totaux** :
  - Total général débit/crédit
  - Total soldes débiteur/créditeur
  - Vérification équilibre (✅/⚠️)
- **Interface** :
  - TopMenu intégré
  - Design responsive
  - Affichage nombre de comptes
- **Protection module** : Fichier `.module-balance.lock`

### Migration depuis BalanceWindow
- Conversion de composant fenêtre → page pleine
- Remplacement `openWindow()` par `router.push()`
- Ajout TopMenu et layout application
- Navigation Grand livre : fenêtre popup → route `/comptes/[numero]`

### Accès
- Menu **Comptes → Balance…**
- Menu **États → Balance**
- URL directe : `/balance`

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
