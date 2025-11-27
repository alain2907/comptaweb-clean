-- Script de mise à jour COMPLÈTE du mapping Compte de Résultat CERFA 2033-B / 2052
-- Basé sur le référentiel PCG complet fourni par l'utilisateur
-- IMPORTANT : Toutes les lignes du CERFA doivent être présentes

-- Supprimer l'ancien mapping
DELETE FROM compte_resultat_mapping;

-- ============================================
-- I. PRODUITS D'EXPLOITATION
-- ============================================

-- Ligne FA (A) : Ventes de marchandises (707*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FA', 'A', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 1, 10, 1, '707', '707', NULL);

-- Ligne FB (B) : Production vendue - biens (701* à 705*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FB', 'B', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 1, 20, 1, '701', '705', NULL);

-- Ligne FC (C) : Production vendue - services (706*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FC', 'C', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 1, 30, 1, '706', '706', NULL);

-- Ligne FD (D) : Production stockée (71*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FD', 'D', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 1, 40, 1, '71', '71', NULL);

-- Ligne FE (E) : Production immobilisée (72*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FE', 'E', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 1, 50, 1, '72', '72', NULL);

-- ============================================
-- II. CHARGES D'EXPLOITATION
-- ============================================

-- Ligne FF (F) : Coût d'achat des marchandises vendues (607*, 6037)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FF', 'F', 'Coût d''achat des marchandises vendues', 'CHARGES', 'EXPLOITATION', 1, 60, 1, '607', '607', NULL);

-- Ligne FG (G) : Achats de matières premières (601*, 602*, 6031, 6032, 6038)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FG', 'G', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 1, 70, 1, '601', '606', NULL);

-- Ligne FH (H) : Autres achats et charges externes (604*, 605*, 606*, 61*, 62*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FH', 'H', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 1, 80, 1, '61', '62', NULL);

-- Ligne FI (I) : Impôts, taxes et versements assimilés (63*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FI', 'I', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 1, 90, 1, '63', '63', NULL);

-- Ligne FJ (J) : Charges de personnel (641*, 645*, 647*, 648*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FJ', 'J', 'Charges de personnel', 'CHARGES', 'EXPLOITATION', 1, 100, 1, '64', '64', NULL);

-- Ligne FK (K) : Dotations aux amortissements et provisions (6811, 6815, 6816, 6817)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FK', 'K', 'Dotations aux amortissements et provisions d''exploitation', 'CHARGES', 'EXPLOITATION', 1, 110, 1, '681', '681', NULL);

-- Ligne FL (L) : Autres charges d'exploitation (65*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FL', 'L', 'Autres charges d''exploitation', 'CHARGES', 'EXPLOITATION', 1, 120, 1, '65', '65', NULL);

-- Ligne FM (M) : Autres produits d'exploitation (75*, 781*, 791*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM', 'M', 'Autres produits d''exploitation', 'PRODUITS', 'EXPLOITATION', 1, 130, 1, '75', '75', NULL);

-- Subventions d'exploitation (74*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM_74', 'M_74', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 2, 131, 1, '74', '74', NULL);

-- Reprises et transferts (781*, 791*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FM_78_79', 'M_78_79', 'Reprises sur provisions et transferts de charges', 'PRODUITS', 'EXPLOITATION', 2, 132, 1, NULL, NULL, '["781", "791"]');

-- ============================================
-- Résultat d'exploitation (GG)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FGG', 'GG', '1 – RÉSULTAT D''EXPLOITATION (I – II)', 'RESULTAT', 'EXPLOITATION', 0, 140, 1, NULL, NULL, '{"type":"resultat_exploitation"}');

-- ============================================
-- III. PRODUITS FINANCIERS
-- ============================================

-- Ligne FN (N) : Produits financiers (76*, 786*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FN', 'N', 'Produits financiers', 'PRODUITS', 'FINANCIER', 1, 150, 1, '76', '76', NULL);

-- Reprises financières (786*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FN_786', 'N_786', 'Reprises sur provisions financières', 'PRODUITS', 'FINANCIER', 2, 151, 1, '786', '786', NULL);

-- ============================================
-- IV. CHARGES FINANCIÈRES
-- ============================================

-- Ligne FO (O) : Charges financières (66*, 686*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FO', 'O', 'Charges financières', 'CHARGES', 'FINANCIER', 1, 160, 1, '66', '66', NULL);

-- Dotations financières (686*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FO_686', 'O_686', 'Dotations aux provisions financières', 'CHARGES', 'FINANCIER', 2, 161, 1, '686', '686', NULL);

-- ============================================
-- Résultat financier (GV)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FGV', 'GV', '2 – RÉSULTAT FINANCIER (V – VI)', 'RESULTAT', 'FINANCIER', 0, 170, 1, NULL, NULL, '{"type":"resultat_financier"}');

-- ============================================
-- Résultat courant avant impôts (GW)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FGW', 'GW', '3 – RÉSULTAT COURANT AVANT IMPÔTS', 'RESULTAT', 'COURANT', 0, 180, 1, NULL, NULL, '{"type":"resultat_courant"}');

-- ============================================
-- V. PRODUITS EXCEPTIONNELS
-- ============================================

-- Ligne FP (P) : Produits exceptionnels (77*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FP', 'P', 'Produits exceptionnels', 'PRODUITS', 'EXCEPTIONNEL', 1, 190, 1, '77', '77', NULL);

-- ============================================
-- VI. CHARGES EXCEPTIONNELLES
-- ============================================

-- Ligne FQ (Q) : Charges exceptionnelles (67*, 687*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FQ', 'Q', 'Charges exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 1, 200, 1, '67', '67', NULL);

-- Dotations exceptionnelles (687*)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FQ_687', 'Q_687', 'Dotations exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 2, 201, 1, '687', '687', NULL);

-- ============================================
-- Résultat exceptionnel (HI)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHI', 'HI', '4 – RÉSULTAT EXCEPTIONNEL (VII – VIII)', 'RESULTAT', 'EXCEPTIONNEL', 0, 210, 1, NULL, NULL, '{"type":"resultat_exceptionnel"}');

-- ============================================
-- Participation des salariés (HJ)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHJ', 'HJ', 'Participation des salariés aux résultats de l''entreprise (IX)', 'CHARGES', 'PARTICIPATION', 1, 220, 1, '691', '691', NULL);

-- ============================================
-- Impôts sur les bénéfices (HK = R)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FR', 'R', 'Impôts sur les bénéfices (X)', 'CHARGES', 'IMPOT', 1, 230, 1, '695', '698', NULL);

-- Alias HK pour compatibilité
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHK', 'HK', 'Impôts sur les bénéfices (X)', 'CHARGES', 'IMPOT', 1, 231, 1, '695', '698', NULL);

-- ============================================
-- TOTAUX
-- ============================================

-- Total des produits (HL)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHL', 'HL', 'TOTAL DES PRODUITS (I + III + V + VII)', 'RESULTAT', 'TOTAL', 0, 240, 1, NULL, NULL, '{"type":"total_produits"}');

-- Total des charges (HM)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHM', 'HM', 'TOTAL DES CHARGES (II + IV + VI + VIII + IX + X)', 'RESULTAT', 'TOTAL', 0, 250, 1, NULL, NULL, '{"type":"total_charges"}');

-- ============================================
-- RÉSULTAT NET (HN = S)
-- ============================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FS', 'S', '5 – BÉNÉFICE OU PERTE', 'RESULTAT', 'RESULTAT', 0, 260, 1, NULL, NULL, '{"type":"resultat_net"}');

-- Alias HN pour compatibilité
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FHN', 'HN', '5 – BÉNÉFICE OU PERTE', 'RESULTAT', 'RESULTAT', 0, 261, 1, NULL, NULL, '{"type":"resultat_net"}');
