-- Mapping SIMPLE : TOUS les comptes 6 et 7 sur 2 lignes principales
DELETE FROM compte_resultat_mapping;

-- TOUS LES PRODUITS (classe 7 complète)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('PRODUITS', 'PRODUITS', 'Total des produits (classe 7)', 'PRODUITS', 'EXPLOITATION', 1, 10, 1, '7', '7', NULL);

-- TOUTES LES CHARGES (classe 6 complète)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('CHARGES', 'CHARGES', 'Total des charges (classe 6)', 'CHARGES', 'EXPLOITATION', 1, 20, 1, '6', '6', NULL);

-- Résultat = Produits - Charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('RESULTAT', 'RESULTAT', 'Résultat de l''exercice', 'RESULTAT', 'RESULTAT', 0, 30, 1, NULL, NULL, '{"type":"resultat_exercice"}');
