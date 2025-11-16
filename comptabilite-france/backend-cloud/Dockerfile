# Dockerfile pour Koyeb
FROM node:20-alpine

WORKDIR /app

# Copier package.json et installer TOUTES les dépendances (besoin de build)
COPY package*.json ./
RUN npm ci

# Copier le code source
COPY . .

# Build l'application
RUN npm run build

# Supprimer les devDependencies après build
RUN npm prune --production

# Exposer le port
EXPOSE 8000

# Démarrer l'application
CMD ["npm", "run", "start:prod"]
