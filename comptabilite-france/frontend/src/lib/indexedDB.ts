/**
 * Service de stockage IndexedDB pour mode PWA (sans backend local)
 * Stocke les données comptables localement dans le navigateur
 */

import { openDB, DBSchema, IDBPDatabase } from 'idb';

// Schéma de la base de données IndexedDB
interface ComptaDB extends DBSchema {
  entreprises: {
    key: number;
    value: {
      id: number;
      nom?: string; // Legacy field
      raison_sociale?: string;
      siret?: string;
      forme_juridique?: string;
      code_naf?: string;
      adresse?: string;
      codePostal?: string; // Legacy field
      code_postal?: string;
      ville?: string;
      telephone?: string;
      email?: string;
      capital_social?: number;
      numero_tva_intra?: string;
      regime_fiscal?: string;
      notes?: string;
      actif?: boolean;
      createdAt: string;
      updatedAt: string;
    };
    indexes: { 'by-nom': string };
  };
  exercices: {
    key: number;
    value: {
      id: number;
      entrepriseId: number;
      annee: number;
      dateDebut: string;
      dateFin: string;
      cloture: boolean;
      createdAt: string;
      updatedAt: string;
    };
    indexes: { 'by-entreprise': number; 'by-annee': number };
  };
  ecritures: {
    key: number;
    value: {
      id: number;
      exerciceId: number;
      date: string;
      journal: string;
      pieceRef?: string;
      libelle: string;
      debit?: number;
      credit?: number;
      compteNumero: string;
      createdAt: string;
      updatedAt: string;
    };
    indexes: { 'by-exercice': number; 'by-date': string; 'by-compte': string };
  };
  comptes: {
    key: string;
    value: {
      numero: string;
      nom: string;
      type: string;
      createdAt: string;
      updatedAt: string;
    };
    indexes: { 'by-type': string };
  };
}

const DB_NAME = 'ComptabiliteFrance';
const DB_VERSION = 2;

let dbInstance: IDBPDatabase<ComptaDB> | null = null;

/**
 * Initialise et retourne la base de données IndexedDB
 */
export async function getDB(): Promise<IDBPDatabase<ComptaDB>> {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<ComptaDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion, transaction) {
      console.log(`[IndexedDB] Upgrade de v${oldVersion} vers v${newVersion}`);

      // Store Entreprises
      if (!db.objectStoreNames.contains('entreprises')) {
        const entrepriseStore = db.createObjectStore('entreprises', {
          keyPath: 'id',
          autoIncrement: true,
        });
        entrepriseStore.createIndex('by-nom', 'nom', { unique: false });
      } else if (oldVersion < 2) {
        // Migration v1 -> v2: Supprimer et recréer l'index by-nom en mode non-unique
        const entrepriseStore = transaction.objectStore('entreprises');

        // Supprimer l'ancien index s'il existe
        if (entrepriseStore.indexNames.contains('by-nom')) {
          entrepriseStore.deleteIndex('by-nom');
        }

        // Recréer l'index en mode non-unique
        entrepriseStore.createIndex('by-nom', 'nom', { unique: false });

        console.log('[IndexedDB] Migration v1→v2: Index by-nom recréé en mode non-unique');
      }

      // Store Exercices
      if (!db.objectStoreNames.contains('exercices')) {
        const exerciceStore = db.createObjectStore('exercices', {
          keyPath: 'id',
          autoIncrement: true,
        });
        exerciceStore.createIndex('by-entreprise', 'entrepriseId');
        exerciceStore.createIndex('by-annee', 'annee');
      }

      // Store Écritures
      if (!db.objectStoreNames.contains('ecritures')) {
        const ecritureStore = db.createObjectStore('ecritures', {
          keyPath: 'id',
          autoIncrement: true,
        });
        ecritureStore.createIndex('by-exercice', 'exerciceId');
        ecritureStore.createIndex('by-date', 'date');
        ecritureStore.createIndex('by-compte', 'compteNumero');
      }

      // Store Comptes
      if (!db.objectStoreNames.contains('comptes')) {
        const compteStore = db.createObjectStore('comptes', {
          keyPath: 'numero',
        });
        compteStore.createIndex('by-type', 'type');
      }
    },
  });

  return dbInstance;
}

/**
 * Ferme la connexion à la base de données
 */
export function closeDB(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

/**
 * Supprime complètement la base de données locale
 * Utile pour réinitialiser l'application
 */
export async function deleteDB(): Promise<void> {
  closeDB();
  await indexedDB.deleteDatabase(DB_NAME);
}

// ============= CRUD Entreprises =============

export async function getAllEntreprises() {
  const db = await getDB();
  return db.getAll('entreprises');
}

export async function getEntreprise(id: number) {
  const db = await getDB();
  return db.get('entreprises', id);
}

export async function createEntreprise(data: Omit<ComptaDB['entreprises']['value'], 'id' | 'createdAt' | 'updatedAt'>) {
  const db = await getDB();
  const now = new Date().toISOString();

  // Assurer compatibilité avec index by-nom
  const entrepriseData: any = {
    ...data,
    id: 0, // Sera auto-incrémenté
    createdAt: now,
    updatedAt: now,
  };

  // Copier raison_sociale vers nom pour compatibilité index
  if (!entrepriseData.nom && entrepriseData.raison_sociale) {
    entrepriseData.nom = entrepriseData.raison_sociale;
  }

  const id = await db.add('entreprises', entrepriseData);
  return db.get('entreprises', id);
}

export async function updateEntreprise(id: number, data: Partial<ComptaDB['entreprises']['value']>) {
  const db = await getDB();
  const existing = await db.get('entreprises', id);
  if (!existing) throw new Error(`Entreprise ${id} not found`);

  const updated: any = {
    ...existing,
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };

  // Copier raison_sociale vers nom pour compatibilité index
  if (!updated.nom && updated.raison_sociale) {
    updated.nom = updated.raison_sociale;
  }

  await db.put('entreprises', updated);
  return updated;
}

export async function deleteEntreprise(id: number) {
  const db = await getDB();
  await db.delete('entreprises', id);
}

// ============= CRUD Exercices =============

export async function getAllExercices() {
  const db = await getDB();
  return db.getAll('exercices');
}

export async function getExercicesByEntreprise(entrepriseId: number) {
  const db = await getDB();
  return db.getAllFromIndex('exercices', 'by-entreprise', entrepriseId);
}

export async function getExercice(id: number) {
  const db = await getDB();
  return db.get('exercices', id);
}

export async function createExercice(data: Omit<ComptaDB['exercices']['value'], 'id' | 'createdAt' | 'updatedAt'>) {
  const db = await getDB();
  const now = new Date().toISOString();
  const id = await db.add('exercices', {
    ...data,
    id: 0,
    createdAt: now,
    updatedAt: now,
  });
  return db.get('exercices', id);
}

export async function updateExercice(id: number, data: Partial<ComptaDB['exercices']['value']>) {
  const db = await getDB();
  const existing = await db.get('exercices', id);
  if (!existing) throw new Error(`Exercice ${id} not found`);

  const updated = {
    ...existing,
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  await db.put('exercices', updated);
  return updated;
}

export async function deleteExercice(id: number) {
  const db = await getDB();
  await db.delete('exercices', id);
}

// ============= CRUD Écritures =============

export async function getAllEcritures() {
  const db = await getDB();
  return db.getAll('ecritures');
}

export async function getEcrituresByExercice(exerciceId: number) {
  const db = await getDB();
  return db.getAllFromIndex('ecritures', 'by-exercice', exerciceId);
}

export async function getEcriture(id: number) {
  const db = await getDB();
  return db.get('ecritures', id);
}

export async function createEcriture(data: Omit<ComptaDB['ecritures']['value'], 'id' | 'createdAt' | 'updatedAt'>) {
  const db = await getDB();
  const now = new Date().toISOString();
  const id = await db.add('ecritures', {
    ...data,
    id: 0,
    createdAt: now,
    updatedAt: now,
  });
  return db.get('ecritures', id);
}

export async function updateEcriture(id: number, data: Partial<ComptaDB['ecritures']['value']>) {
  const db = await getDB();
  const existing = await db.get('ecritures', id);
  if (!existing) throw new Error(`Ecriture ${id} not found`);

  const updated = {
    ...existing,
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  await db.put('ecritures', updated);
  return updated;
}

export async function deleteEcriture(id: number) {
  const db = await getDB();
  await db.delete('ecritures', id);
}

// ============= CRUD Comptes =============

export async function getAllComptes() {
  const db = await getDB();
  return db.getAll('comptes');
}

export async function getCompte(numero: string) {
  const db = await getDB();
  return db.get('comptes', numero);
}

export async function createCompte(data: Omit<ComptaDB['comptes']['value'], 'createdAt' | 'updatedAt'>) {
  const db = await getDB();
  const now = new Date().toISOString();
  await db.add('comptes', {
    ...data,
    createdAt: now,
    updatedAt: now,
  });
  return db.get('comptes', data.numero);
}

export async function updateCompte(numero: string, data: Partial<ComptaDB['comptes']['value']>) {
  const db = await getDB();
  const existing = await db.get('comptes', numero);
  if (!existing) throw new Error(`Compte ${numero} not found`);

  const updated = {
    ...existing,
    ...data,
    numero,
    updatedAt: new Date().toISOString(),
  };
  await db.put('comptes', updated);
  return updated;
}

export async function deleteCompte(numero: string) {
  const db = await getDB();
  await db.delete('comptes', numero);
}
