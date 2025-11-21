import { DataSource } from 'typeorm';
import { bilanMappingCerfaSeed } from '../bilan/bilan-mapping-cerfa.seed';

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: './data/comptabilite.sqlite',
  entities: ['src/**/*.entity.ts'],
  synchronize: false,
});

async function updateBilanMapping() {
  await AppDataSource.initialize();
  console.log('✅ Connected to database');

  const queryRunner = AppDataSource.createQueryRunner();

  try {
    // Supprimer l'ancien mapping
    await queryRunner.query('DELETE FROM bilan_mapping');
    console.log('🗑️  Ancien mapping supprimé');

    // Insérer le nouveau mapping CERFA
    for (const ligne of bilanMappingCerfaSeed) {
      await queryRunner.query(
        `INSERT INTO bilan_mapping
          (section, ligne_libelle, code_poste, code_cerfa, niveau, ordre_affichage, compte_debut, compte_fin, comptes_specifiques, actif)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          ligne.section,
          ligne.ligne_libelle,
          ligne.code_poste,
          ligne.code_cerfa,
          ligne.niveau,
          ligne.ordre_affichage,
          ligne.compte_debut,
          ligne.compte_fin,
          ligne.comptes_specifiques,
          ligne.actif ? 1 : 0,
        ]
      );
    }

    console.log(`✅ ${bilanMappingCerfaSeed.length} lignes CERFA insérées`);

    // Vérifier
    const count = await queryRunner.query('SELECT COUNT(*) as count FROM bilan_mapping');
    console.log(`📊 Total lignes dans la table: ${count[0].count}`);

    // Vérifier quelques codes CERFA
    const actif = await queryRunner.query('SELECT COUNT(*) as count FROM bilan_mapping WHERE section = "ACTIF"');
    const passif = await queryRunner.query('SELECT COUNT(*) as count FROM bilan_mapping WHERE section = "PASSIF"');
    console.log(`   - ACTIF: ${actif[0].count} lignes`);
    console.log(`   - PASSIF: ${passif[0].count} lignes`);

  } catch (error) {
    console.error('❌ Erreur:', error);
    throw error;
  } finally {
    await queryRunner.release();
    await AppDataSource.destroy();
  }
}

updateBilanMapping()
  .then(() => {
    console.log('✅ Mapping CERFA mis à jour avec succès');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Erreur lors de la mise à jour:', error);
    process.exit(1);
  });
