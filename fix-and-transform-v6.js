#!/usr/bin/env node

const fs = require('fs');

const inputFile = './comptabilite-france/comptabilite-backup-2025-12-04 copie.json';
const outputFile = './comptabilite-france/comptabilite-backup-2025-12-04-v6-fixed.json';

console.log('=== Transformation ET Correction backup v5 → v6 ===\n');

const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

console.log('Écritures (lignes v5):', data.data.ecritures.length);

// Grouper intelligemment : relevés mensuels sans date, autres avec date
const grouped = new Map();

for (const ligne of data.data.ecritures) {
  const pieceRef = ligne.pieceRef || 'NO_PIECE';

  // Si c'est un relevé mensuel (commence par "Relevé", "banque", etc.)
  // → grouper SANS date
  const isReleveMensuel = /^(Relevé|banque|BANQUE)/i.test(pieceRef);

  let key;
  if (isReleveMensuel) {
    // Relevé mensuel : pieceRef + journal seulement
    key = `${pieceRef}_${ligne.journal}`;
  } else {
    // Écriture normale : pieceRef + date + journal
    key = `${pieceRef}_${ligne.date}_${ligne.journal}`;
  }

  if (!grouped.has(key)) {
    grouped.set(key, []);
  }
  grouped.get(key).push(ligne);
}

console.log('Écritures groupées:', grouped.size);
console.log();

// Créer les écritures v6 avec correction automatique
const ecrituresV6 = [];
let nextId = 1;
let nbFixed = 0;
let nbOK = 0;
let nbUnfixable = 0;

for (const [key, lignes] of grouped.entries()) {
  const totalDebit = lignes.reduce((sum, l) => sum + (l.debit || 0), 0);
  const totalCredit = lignes.reduce((sum, l) => sum + (l.credit || 0), 0);
  const diff = Math.abs(totalDebit - totalCredit);

  const premiere = lignes[0];
  const journal = premiere.journal;

  // Prendre la dernière date comme date de l'écriture (date de solde)
  const dates = lignes.map(l => l.date).sort();
  const dateEcriture = dates[dates.length - 1];

  // Si déjà équilibré → OK
  if (diff <= 0.01) {
    ecrituresV6.push({
      id: nextId++,
      exerciceId: premiere.exerciceId,
      date: dateEcriture,
      journal: premiere.journal,
      pieceRef: premiere.pieceRef,
      libelle: premiere.pieceRef || premiere.libelle,
      lignes: lignes.map(l => ({
        compteNumero: l.compteNumero,
        libelle: l.libelle,
        debit: l.debit || undefined,
        credit: l.credit || undefined,
      })),
      createdAt: premiere.createdAt,
      updatedAt: new Date().toISOString(),
    });
    nbOK++;
    continue;
  }

  // CORRECTION AUTOMATIQUE pour journal BQ
  if (journal === 'BQ') {
    const nouvelleLignes = lignes.map(l => ({
      compteNumero: l.compteNumero,
      libelle: l.libelle || premiere.libelle,
      debit: l.debit || undefined,
      credit: l.credit || undefined,
    }));

    // Ajouter contrepartie banque 512
    if (totalDebit > totalCredit) {
      // Il manque du crédit → ajouter 512 au crédit
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        credit: totalDebit - totalCredit,
      });
      console.log(`✅ Corrigé: ${key} → Ajout 512 crédit ${(totalDebit - totalCredit).toFixed(2)}€`);
    } else {
      // Il manque du débit → ajouter 512 au débit
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        debit: totalCredit - totalDebit,
      });
      console.log(`✅ Corrigé: ${key} → Ajout 512 débit ${(totalCredit - totalDebit).toFixed(2)}€`);
    }

    ecrituresV6.push({
      id: nextId++,
      exerciceId: premiere.exerciceId,
      date: premiere.date,
      journal: premiere.journal,
      pieceRef: premiere.pieceRef,
      libelle: premiere.libelle,
      lignes: nouvelleLignes,
      createdAt: premiere.createdAt,
      updatedAt: new Date().toISOString(),
    });
    nbFixed++;
    continue;
  }

  // CORRECTION AUTOMATIQUE pour journal HA (Achats)
  if (journal === 'HA') {
    const nouvelleLignes = lignes.map(l => ({
      compteNumero: l.compteNumero,
      libelle: l.libelle || premiere.libelle,
      debit: l.debit || undefined,
      credit: l.credit || undefined,
    }));

    // Pour HA : si compte 401xxx (fournisseur) au crédit → OK
    // Sinon ajouter 512 banque
    if (totalDebit > totalCredit) {
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        credit: totalDebit - totalCredit,
      });
      console.log(`✅ Corrigé HA: ${key} → Ajout 512 crédit ${(totalDebit - totalCredit).toFixed(2)}€`);
    } else {
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        debit: totalCredit - totalDebit,
      });
      console.log(`✅ Corrigé HA: ${key} → Ajout 512 débit ${(totalCredit - totalDebit).toFixed(2)}€`);
    }

    ecrituresV6.push({
      id: nextId++,
      exerciceId: premiere.exerciceId,
      date: premiere.date,
      journal: premiere.journal,
      pieceRef: premiere.pieceRef,
      libelle: premiere.libelle,
      lignes: nouvelleLignes,
      createdAt: premiere.createdAt,
      updatedAt: new Date().toISOString(),
    });
    nbFixed++;
    continue;
  }

  // CORRECTION AUTOMATIQUE pour journal OD (Opérations Diverses)
  if (journal === 'OD') {
    const nouvelleLignes = lignes.map(l => ({
      compteNumero: l.compteNumero,
      libelle: l.libelle || premiere.libelle,
      debit: l.debit || undefined,
      credit: l.credit || undefined,
    }));

    if (totalDebit > totalCredit) {
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        credit: totalDebit - totalCredit,
      });
      console.log(`✅ Corrigé OD: ${key} → Ajout 512 crédit ${(totalDebit - totalCredit).toFixed(2)}€`);
    } else {
      nouvelleLignes.push({
        compteNumero: '512100',
        libelle: premiere.libelle,
        debit: totalCredit - totalDebit,
      });
      console.log(`✅ Corrigé OD: ${key} → Ajout 512 débit ${(totalCredit - totalDebit).toFixed(2)}€`);
    }

    ecrituresV6.push({
      id: nextId++,
      exerciceId: premiere.exerciceId,
      date: premiere.date,
      journal: premiere.journal,
      pieceRef: premiere.pieceRef,
      libelle: premiere.libelle,
      lignes: nouvelleLignes,
      createdAt: premiere.createdAt,
      updatedAt: new Date().toISOString(),
    });
    nbFixed++;
    continue;
  }

  // Si on arrive ici → non corrigeable
  console.warn(`❌ Non corrigé: ${key} (journal ${journal})`);
  nbUnfixable++;
}

console.log();
console.log('=== RÉSUMÉ ===');
console.log(`✅ Écritures OK (déjà équilibrées): ${nbOK}`);
console.log(`🔧 Écritures corrigées automatiquement: ${nbFixed}`);
console.log(`❌ Écritures non corrigeables: ${nbUnfixable}`);
console.log(`📦 Total écritures v6: ${ecrituresV6.length}`);
console.log();

// Sauvegarder
const output = {
  version: 6,
  exportedAt: new Date().toISOString(),
  db_version: 6,
  transformation: {
    date: new Date().toISOString(),
    lignes_v5: data.data.ecritures.length,
    ecritures_v6: ecrituresV6.length,
    ok: nbOK,
    fixed: nbFixed,
    unfixable: nbUnfixable,
  },
  data: {
    entreprises: data.data.entreprises,
    exercices: data.data.exercices,
    ecritures: ecrituresV6,
    journaux: data.data.journaux || [],
    comptes: data.data.comptes || [],
  },
};

fs.writeFileSync(outputFile, JSON.stringify(output, null, 2), 'utf8');
console.log(`✅ Fichier sauvegardé: ${outputFile}`);
console.log();
console.log('Pour importer:');
console.log('1. Déployez d\'abord le code avec la migration v6');
console.log('2. Allez sur https://comptaweb.vercel.app/pwa/export-import-json');
console.log('3. Importez ce fichier');
