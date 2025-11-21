import { DataSource } from 'typeorm';
import { BilanMapping } from './bilan-mapping.entity';
import { bilanMappingCerfaSeed } from './bilan-mapping-cerfa.seed';

export async function initBilanMapping(dataSource: DataSource) {
  const bilanMappingRepository = dataSource.getRepository(BilanMapping);

  // Vérifier si la table est déjà remplie
  const count = await bilanMappingRepository.count();

  if (count > 0) {
    console.log('⚠️  La table bilan_mapping contient déjà des données. Suppression...');
    await bilanMappingRepository.clear();
  }

  console.log('📊 Insertion des lignes du bilan PCG complet...');

  for (const mapping of bilanMappingCerfaSeed) {
    // Nettoyer les valeurs null pour TypeScript
    const cleanMapping: any = { ...mapping };
    if (cleanMapping.compte_debut === null) delete cleanMapping.compte_debut;
    if (cleanMapping.compte_fin === null) delete cleanMapping.compte_fin;
    if (cleanMapping.comptes_specifiques === null) delete cleanMapping.comptes_specifiques;

    const entity = bilanMappingRepository.create(cleanMapping);
    await bilanMappingRepository.save(entity);
  }

  const newCount = await bilanMappingRepository.count();
  console.log(`✅ ${newCount} lignes de bilan insérées avec succès !`);
}
