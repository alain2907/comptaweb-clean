-- Script de mise à jour complète du mapping Compte de Résultat (CERFA 2033-B / 2052)
-- Basé sur le référentiel complet PCG → CERFA fourni par l'utilisateur

-- Supprimer l'ancien mapping
DELETE FROM compte_resultat_mapping;

-- ============================================
-- PRODUITS
-- ============================================

-- Ligne A : Ventes de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FA', 'A', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 1, 10, 1, NULL, NULL, '["707", "7085", "7097"]');

-- Ligne B : Production vendue - biens
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FB', 'B', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 1, 20, 1, NULL, NULL, '["701", "702", "703", "704", "705", "7086", "7087", "7096"]');

-- Ligne C : Production vendue - services
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FC', 'C', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 1, 30, 1, NULL, NULL, '["706", "7081", "7082", "7083"]');

-- Ligne D : Production stockée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FD', 'D', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 1, 40, 1, '71', '71', NULL);

-- Ligne E : Production immobilisée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FE', 'E', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 1, 50, 1, '72', '72', NULL);

-- ============================================
-- CHARGES
-- ============================================

-- Ligne F : Coût d'achat des marchandises vendues
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FF', 'F', 'Coût d''achat des marchandises vendues', 'CHARGES', 'EXPLOITATION', 1, 60, 1, NULL, NULL, '["607", "6037"]');

-- Ligne G : Achats de matières premières
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FG', 'G', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 1, 70, 1, NULL, NULL, '["601", "602", "6031", "6032", "6038"]');

-- Ligne H : Autres achats et charges externes
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FH', 'H', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 1, 80, 1, NULL, NULL, '["604", "605", "606", "61", "62"]');

-- Ligne I : Impôts, taxes et versements assimilés
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FI', 'I', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 1, 90, 1, '63', '63', NULL);

-- Ligne J : Charges de personnel
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FJ', 'J', 'Charges de personnel', 'CHARGES', 'EXPLOITATION', 1, 100, 1, NULL, NULL, '["641", "645", "647", "648"]');

-- Ligne K : Dotations aux amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FK', 'K', 'Dotations aux amortissements et provisions d''exploitation', 'CHARGES', 'EXPLOITATION', 1, 110, 1, NULL, NULL, '["6811", "6815", "6816", "6817"]');

-- Ligne L : Autres charges d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FL', 'L', 'Autres charges d''exploitation', 'CHARGES', 'EXPLOITATION', 1, 120, 1, '65', '65', NULL);

-- Ligne M : Autres produits d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM', 'M', 'Autres produits d''exploitation', 'PRODUITS', 'EXPLOITATION', 1, 130, 1, NULL, NULL, '["75", "781", "791"]');

-- ============================================
-- RÉSULTAT FINANCIER
-- ============================================

-- Ligne N : Produits financiers
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FN', 'N', 'Produits financiers', 'PRODUITS', 'FINANCIER', 1, 140, 1, NULL, NULL, '["76", "786"]');

-- Ligne O : Charges financières
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FO', 'O', 'Charges financières', 'CHARGES', 'FINANCIER', 1, 150, 1, NULL, NULL, '["66", "686"]');

-- ============================================
-- RÉSULTAT EXCEPTIONNEL
-- ============================================

-- Ligne P : Produits exceptionnels
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FP', 'P', 'Produits exceptionnels', 'PRODUITS', 'EXCEPTIONNEL', 1, 160, 1, '77', '77', NULL);

-- Ligne Q : Charges exceptionnelles
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FQ', 'Q', 'Charges exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 1, 170, 1, NULL, NULL, '["67", "687"]');

-- Ligne R : Impôt sur les bénéfices
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FR', 'R', 'Impôt sur les bénéfices', 'CHARGES', 'IMPOT', 1, 180, 1, NULL, NULL, '["695", "698"]');

-- Ligne S : Résultat net de l'exercice
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FS', 'S', 'Résultat net de l''exercice', 'RESULTAT', 'RESULTAT', 0, 190, 1, NULL, NULL, '{"type":"resultat_exercice"}');
