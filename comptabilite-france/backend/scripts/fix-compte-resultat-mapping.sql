-- Script de correction du mapping Compte de Résultat CERFA 2052/2053
-- Basé sur la correspondance officielle PCG -> CERFA

-- Suppression des données existantes
DELETE FROM compte_resultat_mapping;

-- PRODUITS D'EXPLOITATION (Section I du CERFA)

-- FA - Ventes de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FA', 'FA', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 3, 10, 1, '707', '707', '["707", "7085", "7097"]');

-- FD - Production vendue - biens
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FD', 'FD', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 3, 20, 1, '701', '705', '["701", "702", "703", "704", "705", "7086", "7087", "7096"]');

-- FG - Production vendue - services
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FG', 'FG', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 3, 30, 1, '706', '706', '["706", "7081", "7082", "7083"]');

-- FM - Production stockée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FM', 'FM', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 3, 40, 1, '71', '71');

-- FN - Production immobilisée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FN', 'FN', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 3, 50, 1, '72', '72');

-- FO - Subventions d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FO', 'FO', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 60, 1, '74', '74');

-- FP - Reprises sur amortissements et provisions, transferts de charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FP', 'FP', 'Reprises sur amortissements et provisions, transferts de charges', 'PRODUITS', 'EXPLOITATION', 3, 70, 1, '781', '791', '["781", "791"]');

-- FQ - Autres produits d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FQ', 'FQ', 'Autres produits d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 80, 1, '75', '75');

-- FR (I) - Total Produits d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR', 'FR', 'TOTAL I - Produits d''exploitation', 'PRODUITS', 'EXPLOITATION', 2, 90, 1, '{"type": "total_produits_exploitation"}');

-- CHARGES D'EXPLOITATION (Section II du CERFA)

-- FS - Achats de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FS', 'FS', 'Achats de marchandises', 'CHARGES', 'EXPLOITATION', 3, 100, 1, '607', '607');

-- FT - Variation de stocks (marchandises)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FT', 'FT', 'Variation de stocks (marchandises)', 'CHARGES', 'EXPLOITATION', 3, 110, 1, '6037', '6037');

-- FU - Achats de matières premières et autres approvisionnements
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FU', 'FU', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 3, 120, 1, '601', '606', '["601", "602", "6031", "6032", "6038"]');

-- FV - Variation de stocks (matières premières et approvisionnements)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FV', 'FV', 'Variation de stocks (matières premières et approvisionnements)', 'CHARGES', 'EXPLOITATION', 3, 130, 1, '6031', '6038', '["6031", "6032", "6038"]');

-- FW - Autres achats et charges externes
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FW', 'FW', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 3, 140, 1, '604', '629', '["604", "605", "606", "61", "62"]');

-- FX - Impôts, taxes et versements assimilés
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FX', 'FX', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 3, 150, 1, '63', '63');

-- FY - Salaires et traitements
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FY', 'FY', 'Salaires et traitements', 'CHARGES', 'EXPLOITATION', 3, 160, 1, '641', '641');

-- FZ - Charges sociales
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('FZ', 'FZ', 'Charges sociales', 'CHARGES', 'EXPLOITATION', 3, 170, 1, '645', '648', '["645", "647", "648"]');

-- GA - Dotations aux amortissements sur immobilisations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GA', 'GA', 'Dotations aux amortissements sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 180, 1, '6811', '6811');

-- GB - Dotations aux provisions sur immobilisations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('GB', 'GB', 'Dotations aux provisions sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 190, 1, '6815', '6817', '["6815", "6816", "6817"]');

-- GE - Autres charges d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GE', 'GE', 'Autres charges d''exploitation', 'CHARGES', 'EXPLOITATION', 3, 200, 1, '65', '65');

-- GF (II) - Total Charges d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GF', 'GF', 'TOTAL II - Charges d''exploitation', 'CHARGES', 'EXPLOITATION', 2, 210, 1, '{"type": "total_charges_exploitation"}');

-- GG (III) - Résultat d'exploitation (I - II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GG', 'GG', 'RÉSULTAT D''EXPLOITATION (I - II)', 'RESULTAT', 'EXPLOITATION', 1, 220, 1, '{"type": "resultat_exploitation"}');

-- PRODUITS FINANCIERS (Section V du CERFA)

-- GJ - Produits financiers de participations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GJ', 'GJ', 'Produits financiers de participations', 'PRODUITS', 'FINANCIER', 3, 230, 1, '761', '761');

-- GK - Produits des autres valeurs mobilières et créances
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GK', 'GK', 'Produits des autres valeurs mobilières et créances', 'PRODUITS', 'FINANCIER', 3, 240, 1, '762', '762');

-- GL - Autres intérêts et produits assimilés
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('GL', 'GL', 'Autres intérêts et produits assimilés', 'PRODUITS', 'FINANCIER', 3, 250, 1, '763', '764', '["763", "764"]');

-- GM - Reprises sur provisions et transferts de charges (financier)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GM', 'GM', 'Reprises sur provisions et transferts de charges (financier)', 'PRODUITS', 'FINANCIER', 3, 260, 1, '786', '786');

-- GN - Différences positives de change
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GN', 'GN', 'Différences positives de change', 'PRODUITS', 'FINANCIER', 3, 270, 1, '766', '766');

-- GO - Produits nets sur cessions de VMP
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GO', 'GO', 'Produits nets sur cessions de VMP', 'PRODUITS', 'FINANCIER', 3, 280, 1, '767', '767');

-- GP (V) - Total Produits financiers
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GP', 'GP', 'TOTAL V - Produits financiers', 'PRODUITS', 'FINANCIER', 2, 290, 1, '{"type": "total_produits_financiers"}');

-- CHARGES FINANCIÈRES (Section VI du CERFA)

-- GQ - Dotations financières aux amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GQ', 'GQ', 'Dotations financières aux amortissements et provisions', 'CHARGES', 'FINANCIER', 3, 300, 1, '686', '686');

-- GR - Intérêts et charges assimilées
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('GR', 'GR', 'Intérêts et charges assimilées', 'CHARGES', 'FINANCIER', 3, 310, 1, '661', '665', '["661", "664", "665"]');

-- GS - Différences négatives de change
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GS', 'GS', 'Différences négatives de change', 'CHARGES', 'FINANCIER', 3, 320, 1, '666', '666');

-- GT - Charges nettes sur cessions de VMP
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GT', 'GT', 'Charges nettes sur cessions de VMP', 'CHARGES', 'FINANCIER', 3, 330, 1, '667', '667');

-- GU (VI) - Total Charges financières
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GU', 'GU', 'TOTAL VI - Charges financières', 'CHARGES', 'FINANCIER', 2, 340, 1, '{"type": "total_charges_financieres"}');

-- GV (VII) - Résultat financier (V - VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GV', 'GV', 'RÉSULTAT FINANCIER (V - VI)', 'RESULTAT', 'FINANCIER', 1, 350, 1, '{"type": "resultat_financier"}');

-- GW (VIII) - Résultat courant avant impôts (III + VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GW', 'GW', 'RÉSULTAT COURANT AVANT IMPÔTS (III + VII)', 'RESULTAT', 'EXPLOITATION', 1, 360, 1, '{"type": "resultat_courant"}');

-- PRODUITS EXCEPTIONNELS (Section IX du CERFA)

-- HA - Produits exceptionnels sur opérations de gestion
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HA', 'HA', 'Produits exceptionnels sur opérations de gestion', 'PRODUITS', 'EXCEPTIONNEL', 3, 370, 1, '771', '771');

-- HB - Produits exceptionnels sur opérations en capital
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HB', 'HB', 'Produits exceptionnels sur opérations en capital', 'PRODUITS', 'EXCEPTIONNEL', 3, 380, 1, '775', '775');

-- HC - Reprises sur provisions et transferts de charges (exceptionnel)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HC', 'HC', 'Reprises sur provisions et transferts de charges (exceptionnel)', 'PRODUITS', 'EXCEPTIONNEL', 3, 390, 1, '787', '787');

-- HD (IX) - Total Produits exceptionnels
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HD', 'HD', 'TOTAL IX - Produits exceptionnels', 'PRODUITS', 'EXCEPTIONNEL', 2, 400, 1, '{"type": "total_produits_exceptionnels"}');

-- CHARGES EXCEPTIONNELLES (Section X du CERFA)

-- HF - Charges exceptionnelles sur opérations de capital
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HF', 'HF', 'Charges exceptionnelles sur opérations de capital', 'CHARGES', 'EXCEPTIONNEL', 3, 410, 1, '675', '675');

-- HG - Charges exceptionnelles sur opérations de gestion
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('HG', 'HG', 'Charges exceptionnelles sur opérations de gestion', 'CHARGES', 'EXCEPTIONNEL', 3, 420, 1, '671', '678', '["671", "672", "678"]');

-- HH - Dotations exceptionnelles aux amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HH', 'HH', 'Dotations exceptionnelles aux amortissements et provisions', 'CHARGES', 'EXCEPTIONNEL', 3, 430, 1, '687', '687');

-- HI_TOTAL (X) - Total Charges exceptionnelles
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI_TOTAL', 'HI_TOTAL', 'TOTAL X - Charges exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 2, 440, 1, '{"type": "total_charges_exceptionnelles"}');

-- HI (XI) - Résultat exceptionnel (IX - X)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI', 'HI', 'RÉSULTAT EXCEPTIONNEL (IX - X)', 'RESULTAT', 'EXCEPTIONNEL', 1, 450, 1, '{"type": "resultat_exceptionnel"}');

-- IMPÔTS SUR LES BÉNÉFICES

-- HK (X) - Impôts sur les bénéfices
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin, comptes_specifiques)
VALUES ('HK', 'HK', 'Impôts sur les bénéfices', 'CHARGES', 'IMPOTS', 3, 460, 1, '695', '698', '["695", "698"]');

-- TOTAUX ET RÉSULTAT NET

-- HL - Total des produits
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HL', 'HL', 'TOTAL DES PRODUITS', 'PRODUITS', 'RESULTAT', 1, 470, 1, '{"type": "total_produits"}');

-- HM - Total des charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HM', 'HM', 'TOTAL DES CHARGES', 'CHARGES', 'RESULTAT', 1, 480, 1, '{"type": "total_charges"}');

-- HN - Résultat net (bénéfice ou perte)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HN', 'HN', 'RÉSULTAT NET (Bénéfice ou Perte)', 'RESULTAT', 'RESULTAT', 1, 490, 1, '{"type": "resultat_net"}');
