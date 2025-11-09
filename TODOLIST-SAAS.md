# 📋 TodoList - Migration SaaS Hybride

## 🎯 Objectif
Transformer l'application en SaaS hybride avec :
- Frontend hébergé sur Vercel (interface commune)
- Backend local chez chaque client (données comptables)
- Backend cloud pour authentification et licences
- Mode hors-ligne et mode lecture seule si abonnement expiré

---

## Phase 1 : Backend Cloud (Authentification & Licences)

### 1.1 Infrastructure Cloud
- [ ] Choisir le provider (Railway / Render / Heroku / AWS)
- [ ] Créer un nouveau projet NestJS pour le backend cloud
- [ ] Configurer PostgreSQL managé (Supabase / Neon / Railway)
- [ ] Configurer les variables d'environnement cloud

### 1.2 Authentification
- [ ] Installer `@nestjs/passport`, `@nestjs/jwt`, `bcrypt`
- [ ] Créer le module `auth`
- [ ] Créer l'entité `User` (id, email, password, createdAt, updatedAt)
- [ ] Implémenter le endpoint `/auth/signup`
- [ ] Implémenter le endpoint `/auth/login`
- [ ] Implémenter le endpoint `/auth/refresh-token`
- [ ] Configurer JWT strategy
- [ ] Ajouter les guards d'authentification

### 1.3 Gestion des Licences
- [ ] Créer l'entité `Licence` (id, userId, status, expiresAt, plan, createdAt)
- [ ] Créer le module `licences`
- [ ] Implémenter `/licences/check` - Vérifier statut d'une licence
- [ ] Implémenter `/licences/activate` - Activer une licence
- [ ] Implémenter `/licences/renew` - Renouveler un abonnement
- [ ] Créer un cron job pour vérifier les licences expirées
- [ ] Ajouter les statuts : `active`, `expired`, `trial`, `cancelled`

### 1.4 Gestion des Plans
- [ ] Définir les plans : Free (lecture seule), Basic, Pro
- [ ] Créer l'entité `Plan` (id, name, features, price, duration)
- [ ] Implémenter `/plans` - Liste des plans disponibles
- [ ] Définir les features par plan (saisie, import, nb_entreprises, etc.)

---

## Phase 2 : Backend Local (Modifications)

### 2.1 Système de Vérification de Licence ⭐
- [ ] Créer le module `license-check`
- [ ] Implémenter la vérification auprès du backend cloud
- [ ] Stocker le token JWT localement (fichier `.license`)
- [ ] **🔒 SÉCURITÉ : Signature locale de la licence via clé HMAC**
  - [ ] Générer une clé machine unique (MAC address + serial + salt)
  - [ ] Signer la licence avec HMAC-SHA256 (machine_key + license_data)
  - [ ] Vérifier la signature à chaque validation
  - [ ] Empêcher la copie de `.license` entre machines
- [ ] Implémenter un cache de licence (valide 24h hors ligne)
- [ ] Créer un middleware de vérification de licence
- [ ] Ajouter un service qui vérifie périodiquement (toutes les heures)

### 2.2 Mode Lecture Seule
- [ ] Créer un guard `@RequireActiveLicense()` pour les routes protégées
- [ ] Protéger les routes de création/modification :
  - [ ] POST `/ecritures`
  - [ ] PUT `/ecritures/:id`
  - [ ] DELETE `/ecritures/:id`
  - [ ] POST `/fec/import`
  - [ ] POST `/import/*`
- [ ] Retourner un statut 403 avec message explicite
- [ ] Ajouter un endpoint `/license/status` pour le frontend

### 2.3 Connexion au Backend Cloud
- [ ] Ajouter variable d'environnement `CLOUD_API_URL`
- [ ] Créer un service HTTP pour communiquer avec le cloud
- [ ] Implémenter la gestion des erreurs réseau (fallback cache)
- [ ] Configurer les timeouts et retry logic

---

## Phase 3 : Frontend (Interface & PWA)

### 3.1 Authentification Frontend
- [ ] Installer `axios`, `jwt-decode`
- [ ] Créer le contexte `AuthContext`
- [ ] Créer la page `/login`
- [ ] Créer la page `/signup`
- [ ] Créer la page `/forgot-password`
- [ ] Implémenter le stockage du token (localStorage)
- [ ] Créer un `PrivateRoute` wrapper
- [ ] Ajouter un interceptor axios pour ajouter le token

### 3.2 Gestion du Statut d'Abonnement
- [ ] Créer le contexte `LicenseContext`
- [ ] Afficher le statut abonnement dans TopMenu
- [ ] Créer une bannière d'avertissement (licence expirée)
- [ ] Créer la page `/subscription` - Gestion abonnement
- [ ] Désactiver les boutons de saisie/import si lecture seule
- [ ] Afficher un message explicatif en mode lecture seule

### 3.3 PWA (Progressive Web App) ⭐
- [ ] Configurer Vite PWA plugin
- [ ] Créer le `manifest.json`
- [ ] Configurer le service worker
- [ ] Implémenter le cache des assets statiques
- [ ] **🔒 SÉCURITÉ : Cache chiffré pour les données comptables**
  - [ ] Utiliser Web Crypto API pour chiffrer les données en cache
  - [ ] Chiffrer journaux, balances, grands livres consultés
  - [ ] Dérivation de clé depuis le token utilisateur
  - [ ] Auto-destruction du cache après déconnexion
- [ ] Implémenter le mode hors-ligne (afficher indicateur)
- [ ] Tester l'installation sur mobile/desktop
- [ ] Ajouter les icônes PWA (192x192, 512x512)

### 3.4 Interface Utilisateur
- [ ] Créer la page `/dashboard` avec stats abonnement
- [ ] Ajouter un menu "Mon Compte"
- [ ] Créer la page `/profile` - Modifier email/password
- [ ] Créer la page `/billing` - Historique paiements
- [ ] Ajouter un bouton "Mettre à niveau" pour le plan Free

---

## Phase 4 : Distribution & Packaging

### 4.1 Packaging Backend Local ⭐
- [ ] Créer un script d'installation pour le backend local
- [ ] Configurer Electron pour embarquer le backend
- [ ] Créer un installeur Mac (.dmg)
- [ ] Créer un installeur Windows (.exe)
- [ ] Créer un installeur Linux (.AppImage / .deb)
- [ ] **🔒 Auto-update avec vérification de licence**
  - [ ] Installer electron-updater
  - [ ] Vérifier la licence avant de télécharger la MAJ
  - [ ] Mode "auto-update différée" si licence expirée (30 jours de grâce)
  - [ ] Notification utilisateur en cas d'update disponible
  - [ ] Logs des mises à jour pour débogage

### 4.2 Configuration Initiale
- [ ] Créer un wizard de première installation
- [ ] Demander l'email/password (connexion au cloud)
- [ ] Configurer les chemins de stockage (backups, exports, etc.)
- [ ] Vérifier la licence et activer l'application
- [ ] Créer la première entreprise

### 4.3 Déploiement
- [ ] Déployer le backend cloud (Railway / Render)
- [ ] Déployer le frontend sur Vercel
- [ ] Configurer les domaines (api.votreapp.com, app.votreapp.com)
- [ ] Configurer HTTPS et CORS
- [ ] Tester le flux complet de A à Z

---

## Phase 5 : Paiements & Abonnements ⭐

### 5.1 Choix du Provider de Paiement
- [ ] **Option A : Lemon Squeezy (recommandé pour MVP)**
  - [ ] Plus simple que Stripe (gestion TVA UE automatique)
  - [ ] Moins de configuration backend
  - [ ] Webhooks simples
  - [ ] Paddle comme alternative
- [ ] **Option B : Stripe (pour scaling)**
  - [ ] Créer un compte Stripe
  - [ ] Installer `@stripe/stripe-js`, `stripe` (backend)
  - [ ] Créer les produits et prix dans Stripe
  - [ ] Implémenter `/checkout/create-session`
  - [ ] Implémenter le webhook Stripe
  - [ ] Gérer les événements : `checkout.session.completed`, `invoice.paid`, `subscription.deleted`

### 5.2 Gestion des Paiements
- [ ] Créer l'entité `Payment` (id, userId, amount, status, providerId)
- [ ] Implémenter la page de facturation
- [ ] Permettre l'annulation d'abonnement
- [ ] Envoyer des emails de confirmation
- [ ] Gestion de la TVA française (taux 20%)
- [ ] Génération de factures PDF

---

## Phase 6 : Tests & Qualité

### 6.1 Tests Backend
- [ ] Tests unitaires pour l'authentification
- [ ] Tests unitaires pour la vérification de licence
- [ ] Tests E2E pour les flux principaux
- [ ] Tests de charge (nb utilisateurs simultanés)

### 6.2 Tests Frontend
- [ ] Tests unitaires des composants critiques
- [ ] Tests E2E avec Playwright/Cypress
- [ ] Tester le mode hors-ligne
- [ ] Tester le mode lecture seule

### 6.3 Documentation
- [ ] Documenter l'API backend cloud (Swagger)
- [ ] Créer un guide d'installation utilisateur
- [ ] Créer un guide de déploiement
- [ ] Documenter l'architecture dans README.md

---

## Phase 7 : Monitoring & Maintenance

### 7.1 Monitoring ⭐
- [ ] Configurer Sentry pour le tracking d'erreurs
- [ ] Ajouter des logs structurés (Winston)
- [ ] Configurer des alertes (backend down, DB full, etc.)
- [ ] Mettre en place un dashboard de métriques
- [ ] **📡 Healthcheck ping depuis installations locales**
  - [ ] Endpoint `/health/ping` sur backend cloud
  - [ ] Backend local ping toutes les 6h (si online)
  - [ ] Envoyer : version app, OS, dernière utilisation
  - [ ] Dashboard admin : installations actives, versions déployées
  - [ ] Alertes si trop d'installations sur versions obsolètes

### 7.2 Backups Cloud
- [ ] Configurer les backups automatiques PostgreSQL
- [ ] Tester la restauration
- [ ] Documenter le processus de recovery

### 7.3 Analytics & Business Intelligence
- [ ] Tracker les événements clés (signup, login, usage features)
- [ ] Dashboard KPIs (MAU, churn, MRR)
- [ ] Alertes sur anomalies (pic de cancellations, drop usage)

---

## 🔒 Améliorations de Sécurité Critiques

### Anti-piratage & Protection des Licences
1. **Signature HMAC des licences locales** (Phase 2.1)
   - Empêche la copie de fichiers `.license` entre machines
   - Clé unique par machine (MAC + serial + salt)
   - Validation à chaque démarrage

2. **Cache chiffré PWA** (Phase 3.3)
   - Données comptables chiffrées dans le cache navigateur
   - Web Crypto API pour le chiffrement
   - Auto-destruction après déconnexion

3. **Auto-update sécurisée** (Phase 4.1)
   - Vérification de licence avant MAJ
   - Période de grâce de 30 jours
   - Logs d'installation pour audit

4. **Healthcheck & Supervision** (Phase 7.1)
   - Monitoring des installations actives
   - Détection des versions obsolètes
   - Alertes sur comportements suspects

### Stratégie de Lancement Simplifiée
- **MVP** : Lemon Squeezy ou Paddle pour paiements (moins de dev)
- **Scaling** : Migration vers Stripe si nécessaire
- **Avantages** : Gestion TVA UE automatique, webhooks simples

---

## 🎯 Priorités

### Must Have (MVP) ⭐
1. Backend cloud d'authentification + PostgreSQL
2. Système de vérification de licence **avec signature HMAC**
3. Mode lecture seule (blocage saisie/import)
4. Page login/signup frontend
5. Packaging Electron avec backend local
6. **Healthcheck ping** pour monitoring
7. Paiement simple (Lemon Squeezy/Paddle)

### Should Have (V1.1)
1. PWA fonctionnel **avec cache chiffré**
2. Gestion des abonnements
3. **Auto-update avec vérification licence**
4. Interface de profil
5. Dashboard admin (installations, versions)

### Nice to Have (V2.0)
1. Migration vers Stripe (si scaling)
2. Dashboard analytics avancé (KPIs, churn)
3. Multi-langue (i18n)
4. API publique pour intégrations tierces
5. Mode multi-utilisateurs par entreprise

---

## 📊 Estimation (Révisée avec Améliorations)

| Phase | Tâches | Temps estimé | Ajout sécurité |
|-------|--------|--------------|----------------|
| Phase 1 | Backend Cloud (Auth + Licences) | 5-7 jours | +1j (healthcheck) |
| Phase 2 | Backend Local (Licence check) | 3-4 jours | +2j (signature HMAC) |
| Phase 3 | Frontend (Login + PWA) | 7-10 jours | +2j (cache chiffré) |
| Phase 4 | Packaging (Electron + Installeurs) | 4-5 jours | +1j (auto-update sécurisé) |
| Phase 5 | Paiements (Lemon Squeezy) | 2-3 jours | -1j (vs Stripe) |
| Phase 6 | Tests & Qualité | 4-5 jours | - |
| Phase 7 | Monitoring & Analytics | 2-3 jours | - |
| **Total MVP** | | **27-37 jours** | **+5j sécurité** |
| **Total réaliste** | | **32-42 jours** | (avec buffer) |

---

## 🚀 Prochaines Étapes Immédiates

1. ✅ Créer cette todolist
2. ✅ Intégrer les améliorations de sécurité
3. [ ] Décider du provider cloud (Railway/Render recommandé pour débuter)
4. [ ] Décider du provider de paiement (Lemon Squeezy recommandé pour MVP)
5. [ ] Créer le projet backend cloud
6. [ ] Implémenter l'authentification de base
7. [ ] Créer la page de login
8. [ ] Implémenter la signature HMAC des licences

---

## 📝 Notes d'Architecture

### Stack Recommandée pour MVP
- **Backend Cloud** : Railway ou Render (PostgreSQL inclus)
- **Paiements** : Lemon Squeezy (TVA UE auto, factures auto)
- **Monitoring** : Sentry (gratuit jusqu'à 5k events/mois)
- **Frontend** : Vercel (gratuit pour hobby projects)
- **Emails** : Resend ou SendGrid (gratuit tier suffisant)

### Décisions Techniques Clés
1. **Signature HMAC** : Empêche le piratage de licences
2. **Cache chiffré PWA** : Sécurise données en local navigateur
3. **Healthcheck ping** : Monitoring installations actives
4. **Auto-update différée** : 30 jours de grâce après expiration
5. **Lemon Squeezy vs Stripe** : Moins de dev, TVA automatique

---

**Dernière mise à jour** : 2025-11-09 (Améliorations sécurité intégrées)
