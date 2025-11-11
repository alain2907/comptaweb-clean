# 🔑 Récupérer les clés Firebase Backend (2 min)

## Étape rapide

1. **Aller sur** : https://console.firebase.google.com/project/compta-3008/settings/serviceaccounts/adminsdk

2. **Cliquer** sur **"Générer une nouvelle clé privée"**

3. **Confirmer** → Un fichier JSON est téléchargé

4. **Ouvrir le fichier** et me donner ces 3 lignes EXACTES :

```json
{
  "project_id": "compta-3008",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAAS...(très long)...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@compta-3008.iam.gserviceaccount.com"
}
```

5. **Copier-coller ici** les 3 valeurs :
   - `project_id`
   - `client_email`
   - `private_key` (avec les `\n`)

---

**Dès que tu me donnes ces 3 valeurs, je génère le déploiement complet ! 🚀**
