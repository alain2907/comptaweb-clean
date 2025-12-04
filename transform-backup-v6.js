#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Lire le fichier de sauvegarde v5
const inputFile = './comptabilite-france/comptabilite-backup-2025-12-04 copie.json';
const outputFile = './comptabilite-france/comptabilite-backup-2025-12-04-v6.json';

console.log('=== Transformation backup v5 → v6 ===\n');
console.log('Lecture du fichier:', inputFile);

const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

console.log('Entreprises:', data.data.entreprises.length);
console.log('Exercices:', data.data.exercices.length);
console.log('Écritures (lignes v5):', data.data.ecritures.length);
console.log();

// Grouper les écritures par pieceRef + date + journal
const grouped = new Map();

for (const ligne of data.data.ecritures) {
  const key = `${ligne.pieceRef || 'NO_PIECE'}_${ligne.date}_${ligne.journal}`;

  if (!grouped.has(key)) {
    grouped.set(key, []);
  }

  grouped.get(key).push(ligne);
}

console.log('Écritures groupées trouvées:', grouped.size);
console.log();

// Créer les nouvelles écritures au format v6
const ecrituresV6 = [];
let nextId = 1;
let nbRejected = 0;
const rejected = [];

for (const [key, lignes] of grouped.entries()) {
  // Calculer les totaux
  const totalDebit = lignes.reduce((sum, l) => sum + (l.debit || 0), 0);
  const totalCredit = lignes.reduce((sum, l) => sum + (l.credit || 0), 0);

  // Vérifier équilibre (tolérance 0.01€)
  const diff = Math.abs(totalDebit - totalCredit);
  if (diff > 0.01) {
    console.warn(`⚠️  Écriture NON SOLDÉE: ${key}`);
    console.warn(`   Débit: ${totalDebit.toFixed(2)}€, Crédit: ${totalCredit.toFixed(2)}€, Diff: ${diff.toFixed(2)}€`);
    console.warn(`   Lignes:`, lignes.map(l => `${l.compteNumero} ${l.debit ? 'D' : 'C'} ${(l.debit || l.credit).toFixed(2)}€`).join(', '));
    console.warn();
    nbRejected++;
    rejected.push({
      key,
      lignes,
      totalDebit,
      totalCredit,
      diff
    });
    continue;
  }

  // Prendre la première ligne comme base
  const premiere = lignes[0];

  // Créer l'écriture groupée
  const ecritureGroupee = {
    id: nextId++,
    exerciceId: premiere.exerciceId,
    date: premiere.date,
    journal: premiere.journal,
    pieceRef: premiere.pieceRef,
    libelle: premiere.libelle,
    lignes: lignes.map(l => ({
      compteNumero: l.compteNumero,
      libelle: l.libelle || premiere.libelle,
      debit: l.debit || undefined,
      credit: l.credit || undefined,
    })),
    createdAt: premiere.createdAt,
    updatedAt: new Date().toISOString(),
  };

  ecrituresV6.push(ecritureGroupee);
}

console.log('✅ Écritures v6 créées:', ecrituresV6.length);
console.log('❌ Écritures rejetées (non soldées):', nbRejected);
console.log();

// Créer le nouveau fichier de sauvegarde
const output = {
  version: 6,
  exportedAt: new Date().toISOString(),
  db_version: 6,
  original_backup: {
    version: data.version,
    exportedAt: data.exportedAt,
  },
  transformation: {
    date: new Date().toISOString(),
    lignes_v5: data.data.ecritures.length,
    ecritures_v6: ecrituresV6.length,
    rejected: nbRejected,
  },
  data: {
    entreprises: data.data.entreprises,
    exercices: data.data.exercices,
    ecritures: ecrituresV6,
    journaux: data.data.journaux || [],
    comptes: data.data.comptes || [],
  },
};

// Sauvegarder
fs.writeFileSync(outputFile, JSON.stringify(output, null, 2), 'utf8');
console.log('✅ Fichier transformé sauvegardé:', outputFile);
console.log();

// Afficher un résumé
console.log('=== RÉSUMÉ ===');
console.log(`Format v5 → v6`);
console.log(`${data.data.ecritures.length} lignes → ${ecrituresV6.length} écritures groupées`);
console.log(`${nbRejected} écritures rejetées (non soldées)`);
console.log();

if (rejected.length > 0) {
  console.log('=== ÉCRITURES REJETÉES (détail) ===');
  fs.writeFileSync(
    './comptabilite-france/ecritures-rejetees.json',
    JSON.stringify(rejected, null, 2),
    'utf8'
  );
  console.log('Détails sauvegardés dans: ./comptabilite-france/ecritures-rejetees.json');
  console.log();
  console.log('⚠️  ATTENTION: Ces écritures ne seront PAS importées car elles ne sont pas équilibrées.');
  console.log('Vous devez les corriger manuellement avant de les réimporter.');
}

console.log();
console.log('Pour importer ce fichier dans votre PWA:');
console.log('1. Allez sur https://comptaweb.vercel.app/pwa/export-import-json');
console.log('2. Cliquez sur "Importer depuis JSON"');
console.log('3. Sélectionnez le fichier:', path.basename(outputFile));
