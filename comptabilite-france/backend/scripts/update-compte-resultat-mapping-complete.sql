-- Script de mise à jour complète du mapping Compte de Résultat (CERFA 2033-B / 2052)
-- TOUS les comptes de classe 6 et 7 doivent être repris automatiquement

-- Supprimer l'ancien mapping
DELETE FROM compte_resultat_mapping;

-- ============================================
-- PRODUITS D'EXPLOITATION (Classe 70-75, 781, 791)
-- ============================================

-- Ligne A : Ventes de marchandises (707*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FA', 'A', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 1, 10, 1, '707', '707', NULL);

-- Ligne B : Production vendue - biens (701* à 705*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FB', 'B', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 1, 20, 1, '701', '705', NULL);

-- Ligne C : Production vendue - services (706*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FC', 'C', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 1, 30, 1, '706', '706', NULL);

-- Ligne D : Production stockée (71*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FD', 'D', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 1, 40, 1, '71', '71', NULL);

-- Ligne E : Production immobilisée (72*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FE', 'E', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 1, 50, 1, '72', '72', NULL);

-- Autres produits d'exploitation (74*, 75*, 781*, 791*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM', 'M', 'Subventions d''exploitation et autres produits', 'PRODUITS', 'EXPLOITATION', 1, 55, 1, '74', '75', NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM2', 'M2', 'Reprises et transferts de charges', 'PRODUITS', 'EXPLOITATION', 1, 56, 1, NULL, NULL, '["781", "791"]');

-- ============================================
-- CHARGES D'EXPLOITATION (Classe 60-65)
-- ============================================

-- Ligne F : Achats de marchandises (607*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FF', 'F', 'Achats de marchandises', 'CHARGES', 'EXPLOITATION', 1, 60, 1, '607', '607', NULL);

-- Ligne G : Achats matières premières (601*, 602*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FG', 'G', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 1, 70, 1, '601', '606', NULL);

-- Ligne H : Autres achats et charges externes (61*, 62*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FH', 'H', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 1, 80, 1, '61', '62', NULL);

-- Ligne I : Impôts et taxes (63*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FI', 'I', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 1, 90, 1, '63', '63', NULL);

-- Ligne J : Charges de personnel (64*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FJ', 'J', 'Charges de personnel', 'CHARGES', 'EXPLOITATION', 1, 100, 1, '64', '64', NULL);

-- Ligne K : Dotations aux amortissements (681*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FK', 'K', 'Dotations aux amortissements et provisions', 'CHARGES', 'EXPLOITATION', 1, 110, 1, '681', '681', NULL);

-- Ligne L : Autres charges (65*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FL', 'L', 'Autres charges d''exploitation', 'CHARGES', 'EXPLOITATION', 1, 120, 1, '65', '65', NULL);

-- ============================================
-- RÉSULTAT FINANCIER (Classe 76, 66, 786, 686)
-- ============================================

-- Ligne N : Produits financiers (76*, 786*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FN', 'N', 'Produits financiers', 'PRODUITS', 'FINANCIER', 1, 140, 1, '76', '76', NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FN2', 'N2', 'Reprises sur provisions financières', 'PRODUITS', 'FINANCIER', 1, 141, 1, '786', '786', NULL);

-- Ligne O : Charges financières (66*, 686*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FO', 'O', 'Charges financières', 'CHARGES', 'FINANCIER', 1, 150, 1, '66', '66', NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FO2', 'O2', 'Dotations aux provisions financières', 'CHARGES', 'FINANCIER', 1, 151, 1, '686', '686', NULL);

-- ============================================
-- RÉSULTAT EXCEPTIONNEL (Classe 77, 67, 687)
-- ============================================

-- Ligne P : Produits exceptionnels (77*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FP', 'P', 'Produits exceptionnels', 'PRODUITS', 'EXCEPTIONNEL', 1, 160, 1, '77', '77', NULL);

-- Ligne Q : Charges exceptionnelles (67*, 687*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FQ', 'Q', 'Charges exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 1, 170, 1, '67', '67', NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FQ2', 'Q2', 'Dotations exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 1, 171, 1, '687', '687', NULL);

-- ============================================
-- IMPÔT SUR LES BÉNÉFICES (Classe 69)
-- ============================================

-- Ligne R : Impôt sur les bénéfices (695*, 698*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FR', 'R', 'Impôt sur les bénéfices', 'CHARGES', 'IMPOT', 1, 180, 1, '69', '69', NULL);

-- ============================================
-- RÉSULTAT NET
-- ============================================

-- Ligne S : Résultat net
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FS', 'S', 'Résultat net de l''exercice', 'RESULTAT', 'RESULTAT', 0, 190, 1, NULL, NULL, '{"type":"resultat_exercice"}');
