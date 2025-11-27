-- Mapping officiel CERFA 2052-SD Compte de Résultat
-- Basé sur le formulaire DGFiP N° 2052-SD 2025

DELETE FROM compte_resultat_mapping;

-- ============================================================================
-- I. PRODUITS D'EXPLOITATION
-- ============================================================================

-- Ventes de marchandises (lignes FA, FB, FC)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FA', 'FA', 'Ventes de marchandises (France)', 'PRODUITS', 'EXPLOITATION', 3, 10, 1, '707', '708');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FB', 'FB', 'Ventes de marchandises (Exportations)', 'PRODUITS', 'EXPLOITATION', 3, 11, 1, NULL, NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FC', 'FC', 'Ventes de marchandises (TOTAL)', 'PRODUITS', 'EXPLOITATION', 3, 12, 1, NULL, NULL, '{"type":"somme_lignes","codes":["FA","FB"]}');

-- Production vendue (lignes FD, FE, FG)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FD', 'FD', 'Production vendue - Biens', 'PRODUITS', 'EXPLOITATION', 3, 20, 1, '701', '705');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FE', 'FE', 'Production vendue - Services', 'PRODUITS', 'EXPLOITATION', 3, 21, 1, '706', '706');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FG', 'FG', 'Production vendue (TOTAL)', 'PRODUITS', 'EXPLOITATION', 3, 22, 1, NULL, NULL, '{"type":"somme_lignes","codes":["FD","FE"]}');

-- Chiffre d'affaires nets (lignes FF-FH, FI, FJ-FL)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FF', 'FF', 'Dont à l''étranger', 'PRODUITS', 'EXPLOITATION', 3, 23, 0, NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FH', 'FH', 'Dont dans la CEE', 'PRODUITS', 'EXPLOITATION', 3, 24, 0, NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FI', 'FI', 'Rabais, remises, ristournes accordés par l''entreprise', 'PRODUITS', 'EXPLOITATION', 3, 25, 1, '{"type":"compte","compte":"709"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FJ', 'FJ', 'Chiffres d''affaires nets (France)', 'PRODUITS', 'EXPLOITATION', 3, 30, 1, NULL, NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FK', 'FK', 'Chiffres d''affaires nets (Exportations et livraisons intracommunautaires)', 'PRODUITS', 'EXPLOITATION', 3, 31, 1, NULL, NULL);

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FL', 'FL', 'Chiffres d''affaires nets (TOTAL)', 'PRODUITS', 'EXPLOITATION', 2, 32, 1, NULL, NULL, '{"type":"somme_lignes","codes":["FJ","FK"]}');

-- Autres produits d'exploitation (lignes FM-FR)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FM', 'FM', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 3, 40, 1, '71', '71');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FN', 'FN', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 3, 50, 1, '72', '72');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FO', 'FO', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 60, 1, '74', '74');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FP', 'FP', 'Reprises sur amortissements et provisions, transferts de charges', 'PRODUITS', 'EXPLOITATION', 3, 70, 1, '["781", "791"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FQ', 'FQ', 'Autres produits', 'PRODUITS', 'EXPLOITATION', 3, 80, 1, '75', '75');

-- TOTAL DES PRODUITS D'EXPLOITATION (ligne FR = I)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR', 'FR', 'TOTAL DES PRODUITS D''EXPLOITATION (I)', 'PRODUITS', 'EXPLOITATION', 2, 90, 1, '{"type":"total_produits_exploitation"}');

-- ============================================================================
-- II. CHARGES D'EXPLOITATION
-- ============================================================================

-- Achats (lignes FS-FW)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FS', 'FS', 'Achats de marchandises (y compris droits de douane)', 'CHARGES', 'EXPLOITATION', 3, 100, 1, '607', '607');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FT', 'FT', 'Variation de stocks (marchandises)', 'CHARGES', 'EXPLOITATION', 3, 110, 1, '6037', '6037');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FU', 'FU', 'Achats de matières premières et autres approvisionnements (y compris droits de douane)', 'CHARGES', 'EXPLOITATION', 3, 120, 1, '601', '606');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FV', 'FV', 'Variation de stocks (matières premières et approvisionnements)', 'CHARGES', 'EXPLOITATION', 3, 130, 1, '6031', '6032');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FW', 'FW', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 3, 140, 1, '61', '62');

-- Impôts et taxes (ligne FX)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FX', 'FX', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 3, 150, 1, '63', '63');

-- Charges de personnel (lignes FY-FZ)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FY', 'FY', 'Salaires et traitements', 'CHARGES', 'EXPLOITATION', 3, 160, 1, '641', '641');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FZ', 'FZ', 'Charges sociales', 'CHARGES', 'EXPLOITATION', 3, 170, 1, '645', '648');

-- Dotations d'exploitation (lignes GA-GD)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GA', 'GA', 'Dotations aux amortissements sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 180, 1, '681', '681');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GB', 'GB', 'Dotations aux provisions sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 190, 1, '{"type":"compte","compte":"6816"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GC', 'GC', 'Dotations aux provisions sur actif circulant', 'CHARGES', 'EXPLOITATION', 3, 200, 1, '{"type":"compte","compte":"6817"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GD', 'GD', 'Dotations aux provisions pour risques et charges', 'CHARGES', 'EXPLOITATION', 3, 210, 1, '6815', '6815');

-- Autres charges (ligne GE)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GE', 'GE', 'Autres charges', 'CHARGES', 'EXPLOITATION', 3, 220, 1, '65', '65');

-- TOTAL DES CHARGES D'EXPLOITATION (ligne GF = II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GF', 'GF', 'TOTAL DES CHARGES D''EXPLOITATION (II)', 'CHARGES', 'EXPLOITATION', 2, 230, 1, '{"type":"total_charges_exploitation"}');

-- ============================================================================
-- RÉSULTAT D'EXPLOITATION (ligne GG)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GG', 'GG', '1 – RÉSULTAT D''EXPLOITATION (I – II)', 'RESULTAT', 'EXPLOITATION', 2, 240, 1, '{"type":"resultat_exploitation"}');

-- Opérations en commun (lignes GH-GI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GH', 'GH', 'Bénéfice attribué ou perte transférée (III)', 'PRODUITS', 'EXPLOITATION', 3, 250, 0, '755', '755');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GI', 'GI', 'Perte supportée ou bénéfice transféré (IV)', 'CHARGES', 'EXPLOITATION', 3, 260, 0, '655', '655');

-- ============================================================================
-- V. PRODUITS FINANCIERS (lignes GJ-GP)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GJ', 'GJ', 'Produits financiers de participations', 'PRODUITS', 'FINANCIER', 3, 270, 1, '761', '761');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GK', 'GK', 'Produits des autres valeurs mobilières et créances de l''actif immobilisé', 'PRODUITS', 'FINANCIER', 3, 280, 1, '762', '764');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GL', 'GL', 'Autres intérêts et produits assimilés', 'PRODUITS', 'FINANCIER', 3, 290, 1, '765', '768');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GM', 'GM', 'Reprises sur provisions et transferts de charges', 'PRODUITS', 'FINANCIER', 3, 300, 1, '["786", "796"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GN', 'GN', 'Différences positives de change', 'PRODUITS', 'FINANCIER', 3, 310, 1, '766', '766');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GO', 'GO', 'Produits nets sur cessions de valeurs mobilières de placement', 'PRODUITS', 'FINANCIER', 3, 320, 1, '767', '767');

-- TOTAL DES PRODUITS FINANCIERS (ligne GP = V)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GP', 'GP', 'TOTAL DES PRODUITS FINANCIERS (V)', 'PRODUITS', 'FINANCIER', 2, 330, 1, '{"type":"total_produits_financiers"}');

-- ============================================================================
-- VI. CHARGES FINANCIÈRES (lignes GQ-GU)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GQ', 'GQ', 'Dotations financières aux amortissements et provisions', 'CHARGES', 'FINANCIER', 3, 340, 1, '686', '686');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GR', 'GR', 'Intérêts et charges assimilées', 'CHARGES', 'FINANCIER', 3, 350, 1, '661', '668');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GS', 'GS', 'Différences négatives de change', 'CHARGES', 'FINANCIER', 3, 360, 1, '666', '666');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GT', 'GT', 'Charges nettes sur cessions de valeurs mobilières de placement', 'CHARGES', 'FINANCIER', 3, 370, 1, '667', '667');

-- TOTAL DES CHARGES FINANCIÈRES (ligne GU = VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GU', 'GU', 'TOTAL DES CHARGES FINANCIÈRES (VI)', 'CHARGES', 'FINANCIER', 2, 380, 1, '{"type":"total_charges_financieres"}');

-- ============================================================================
-- RÉSULTAT FINANCIER (ligne GV)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GV', 'GV', '2 – RÉSULTAT FINANCIER (V – VI)', 'RESULTAT', 'FINANCIER', 2, 390, 1, '{"type":"resultat_financier"}');

-- ============================================================================
-- RÉSULTAT COURANT AVANT IMPÔTS (ligne GW)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GW', 'GW', '3 – RÉSULTAT COURANT AVANT IMPÔTS (I – II + III – IV + V – VI)', 'RESULTAT', 'COURANT', 2, 400, 1, '{"type":"resultat_courant"}');

-- ============================================================================
-- VII. PRODUITS EXCEPTIONNELS (lignes GX-HC)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GX', 'GX', 'Produits exceptionnels sur opérations de gestion', 'PRODUITS', 'EXCEPTIONNEL', 3, 410, 1, '771', '771');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GY', 'GY', 'Produits exceptionnels sur opérations en capital', 'PRODUITS', 'EXCEPTIONNEL', 3, 420, 1, '775', '778');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GZ', 'GZ', 'Reprises sur provisions et transferts de charges', 'PRODUITS', 'EXCEPTIONNEL', 3, 430, 1, '["787", "797"]');

-- TOTAL DES PRODUITS EXCEPTIONNELS (ligne HC = VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HC', 'HC', 'TOTAL DES PRODUITS EXCEPTIONNELS (VII)', 'PRODUITS', 'EXCEPTIONNEL', 2, 440, 1, '{"type":"total_produits_exceptionnels"}');

-- ============================================================================
-- VIII. CHARGES EXCEPTIONNELLES (lignes HD-HH)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HD', 'HD', 'Charges exceptionnelles sur opérations de gestion', 'CHARGES', 'EXCEPTIONNEL', 3, 450, 1, '671', '671');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HE', 'HE', 'Charges exceptionnelles sur opérations en capital', 'CHARGES', 'EXCEPTIONNEL', 3, 460, 1, '675', '678');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HF', 'HF', 'Dotations exceptionnelles aux amortissements et provisions', 'CHARGES', 'EXCEPTIONNEL', 3, 470, 1, '687', '687');

-- TOTAL DES CHARGES EXCEPTIONNELLES (ligne HH = VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HH', 'HH', 'TOTAL DES CHARGES EXCEPTIONNELLES (VIII)', 'CHARGES', 'EXCEPTIONNEL', 2, 480, 1, '{"type":"total_charges_exceptionnelles"}');

-- ============================================================================
-- RÉSULTAT EXCEPTIONNEL (ligne HI)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI', 'HI', '4 – RÉSULTAT EXCEPTIONNEL (VII – VIII)', 'RESULTAT', 'EXCEPTIONNEL', 2, 490, 1, '{"type":"resultat_exceptionnel"}');

-- ============================================================================
-- PARTICIPATION ET IMPÔTS (lignes HJ-HK)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HJ', 'HJ', 'Participation des salariés aux résultats de l''entreprise (IX)', 'CHARGES', 'IMPOTS', 3, 500, 1, '691', '691');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HK', 'HK', 'Impôts sur les bénéfices (X)', 'CHARGES', 'IMPOTS', 3, 510, 1, '695', '698');

-- ============================================================================
-- TOTAUX ET RÉSULTAT NET (lignes HL-HN)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HL', 'HL', 'TOTAL DES PRODUITS (I + III + V + VII)', 'RESULTAT', 'TOTAL', 1, 520, 1, '{"type":"total_produits"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HM', 'HM', 'TOTAL DES CHARGES (II + IV + VI + VIII + IX + X)', 'RESULTAT', 'TOTAL', 1, 530, 1, '{"type":"total_charges"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HN', 'HN', '5 – BÉNÉFICE OU PERTE', 'RESULTAT', 'NET', 1, 540, 1, '{"type":"resultat_net"}');
