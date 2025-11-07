import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { entreprisesApi, Entreprise } from '../api/entreprises';
import { exercicesApi, Exercice } from '../api/exercices';

interface EntrepriseContextType {
  entreprise: Entreprise | null;
  exercice: Exercice | null;
  entreprises: Entreprise[];
  exercices: Exercice[];
  setEntrepriseId: (id: number) => void;
  setExerciceId: (id: number) => void;
  loading: boolean;
}

const EntrepriseContext = createContext<EntrepriseContextType | undefined>(undefined);

export function EntrepriseProvider({ children }: { children: ReactNode }) {
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [exercice, setExercice] = useState<Exercice | null>(null);
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [exercices, setExercices] = useState<Exercice[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger les entreprises au montage
  useEffect(() => {
    async function loadEntreprises() {
      try {
        const data = await entreprisesApi.getAll();
        setEntreprises(data);

        // Restaurer l'entreprise depuis le localStorage
        const savedEntrepriseId = localStorage.getItem('selectedEntrepriseId');
        if (savedEntrepriseId) {
          const ent = data.find((e) => e.id === parseInt(savedEntrepriseId));
          if (ent) {
            setEntreprise(ent);
          }
        }
      } catch (error) {
        console.error('Erreur lors du chargement des entreprises:', error);
      } finally {
        setLoading(false);
      }
    }
    loadEntreprises();
  }, []);

  // Charger les exercices quand l'entreprise change
  useEffect(() => {
    if (!entreprise) {
      setExercices([]);
      setExercice(null);
      return;
    }

    async function loadExercices() {
      try {
        const data = await exercicesApi.getByEntreprise(entreprise!.id);
        setExercices(data);

        // Restaurer l'exercice depuis le localStorage
        const savedExerciceId = localStorage.getItem('selectedExerciceId');
        if (savedExerciceId) {
          const ex = data.find((e) => e.id === parseInt(savedExerciceId));
          if (ex) {
            setExercice(ex);
            return;
          }
        }

        // Sinon, sélectionner le premier exercice
        if (data.length > 0) {
          setExercice(data[0]);
        }
      } catch (error) {
        console.error('Erreur lors du chargement des exercices:', error);
      }
    }
    loadExercices();
  }, [entreprise]);

  const setEntrepriseId = (id: number) => {
    if (id === 0) {
      setEntreprise(null);
      setExercice(null);
      setExercices([]);
      localStorage.removeItem('selectedEntrepriseId');
      localStorage.removeItem('selectedExerciceId');
      return;
    }

    const ent = entreprises.find((e) => e.id === id);
    if (ent) {
      setEntreprise(ent);
      localStorage.setItem('selectedEntrepriseId', id.toString());
    }
  };

  const setExerciceId = (id: number) => {
    if (id === 0) {
      setExercice(null);
      localStorage.removeItem('selectedExerciceId');
      return;
    }

    const ex = exercices.find((e) => e.id === id);
    if (ex) {
      setExercice(ex);
      localStorage.setItem('selectedExerciceId', id.toString());
    }
  };

  return (
    <EntrepriseContext.Provider
      value={{
        entreprise,
        exercice,
        entreprises,
        exercices,
        setEntrepriseId,
        setExerciceId,
        loading,
      }}
    >
      {children}
    </EntrepriseContext.Provider>
  );
}

export function useEntreprise() {
  const context = useContext(EntrepriseContext);
  if (context === undefined) {
    throw new Error('useEntreprise must be used within an EntrepriseProvider');
  }
  return context;
}
