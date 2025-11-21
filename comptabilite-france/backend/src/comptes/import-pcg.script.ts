import { DataSource } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Script pour importer le Plan Comptable Général (PCG 2017) dans la base de données
 * Source: https://github.com/Seb35/plans-comptables-francais
 */

async function importPCG() {
  // Configuration de la connexion à la base de données
  const dataSource = new DataSource({
    type: 'sqlite',
    database: path.join(__dirname, '../../../compta.db'),
    synchronize: false,
  });

  await dataSource.initialize();
  console.log('✅ Connexion à la base de données établie');

  // Lire le fichier CSV du PCG
  const csvPath = path.join(__dirname, 'PCG-2017.csv');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const lines = csvContent.split('\n').filter((line) => line.trim());

  console.log(`📄 ${lines.length} lignes trouvées dans le fichier PCG`);

  // Demander l'ID de l'entreprise
  const entrepriseId = process.argv[2];
  if (!entrepriseId) {
    console.error('❌ Usage: npm run import-pcg <entreprise_id>');
    console.error('   Exemple: npm run import-pcg 1');
    process.exit(1);
  }

  console.log(`🏢 Import pour l'entreprise ID: ${entrepriseId}`);

  // Parser et insérer les comptes
  let inserted = 0;
  let skipped = 0;

  for (const line of lines) {
    const [numero, niveau, libelle] = line.split('\t');

    if (!numero || !libelle) {
      skipped++;
      continue;
    }

    try {
      // Vérifier si le compte existe déjà
      const existing = await dataSource.query(
        'SELECT id FROM comptes WHERE numero_compte = ? AND entreprise_id = ?',
        [numero, entrepriseId],
      );

      if (existing.length > 0) {
        skipped++;
        continue;
      }

      // Insérer le compte
      await dataSource.query(
        `INSERT INTO comptes (numero_compte, libelle, entreprise_id, actif)
         VALUES (?, ?, ?, 1)`,
        [numero, libelle, entrepriseId],
      );

      inserted++;

      if (inserted % 100 === 0) {
        console.log(`   ⏳ ${inserted} comptes importés...`);
      }
    } catch (error) {
      console.error(`❌ Erreur pour le compte ${numero}:`, error.message);
    }
  }

  await dataSource.destroy();

  console.log('\n✅ Import terminé!');
  console.log(`   📊 ${inserted} comptes importés`);
  console.log(`   ⏭️  ${skipped} comptes ignorés (déjà existants ou invalides)`);
}

importPCG().catch((error) => {
  console.error('❌ Erreur fatale:', error);
  process.exit(1);
});
