-- Mapping EXACT CERFA 2052-SD selon référence PCG fournie
-- Utilisation de comptes_specifiques avec des patterns pour les wildcards

DELETE FROM compte_resultat_mapping;

-- ============================================================================
-- I. PRODUITS D'EXPLOITATION
-- ============================================================================

-- Ligne A: Ventes de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FA', 'FA', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 3, 10, 1, '["707", "7085", "7097"]');

-- Ligne B: Production vendue - biens
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FB', 'FB', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 3, 20, 1, '["701", "702", "703", "704", "705", "7086", "7087", "7096"]');

-- Ligne C: Production vendue - services
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FC', 'FC', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 3, 30, 1, '["706", "7081", "7082", "7083"]');

-- Ligne D: Production stockée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FD', 'FD', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 3, 40, 1, '71', '71');

-- Ligne E: Production immobilisée
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FE', 'FE', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 3, 50, 1, '72', '72');

-- Ligne F: Subventions d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FF', 'FF', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 60, 1, '74', '74');

-- Ligne G: Reprises sur amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FG', 'FG', 'Reprises sur amortissements et provisions, transferts de charges', 'PRODUITS', 'EXPLOITATION', 3, 70, 1, '["781", "791"]');

-- Ligne H: Autres produits
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FH', 'FH', 'Autres produits', 'PRODUITS', 'EXPLOITATION', 3, 80, 1, '75', '75');

-- TOTAL PRODUITS D'EXPLOITATION (I)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR', 'FR', 'TOTAL DES PRODUITS D''EXPLOITATION (I)', 'PRODUITS', 'EXPLOITATION', 2, 90, 1, '{"type":"total_produits_exploitation"}');

-- ============================================================================
-- II. CHARGES D'EXPLOITATION
-- ============================================================================

-- Ligne I: Achats de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FI', 'FI', 'Achats de marchandises (y compris droits de douane)', 'CHARGES', 'EXPLOITATION', 3, 100, 1, '["607"]');

-- Ligne J: Variation de stocks (marchandises)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FJ', 'FJ', 'Variation de stocks (marchandises)', 'CHARGES', 'EXPLOITATION', 3, 110, 1, '["6037"]');

-- Ligne K: Achats de matières premières et autres approvisionnements
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FK', 'FK', 'Achats de matières premières et autres approvisionnements (y compris droits de douane)', 'CHARGES', 'EXPLOITATION', 3, 120, 1, '601', '606');

-- Ligne L: Variation de stocks (matières premières et approvisionnements)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FL', 'FL', 'Variation de stocks (matières premières et approvisionnements)', 'CHARGES', 'EXPLOITATION', 3, 130, 1, '["6031", "6032"]');

-- Ligne M: Autres achats et charges externes
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FM', 'FM', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 3, 140, 1, '61', '62');

-- Ligne N: Impôts, taxes et versements assimilés
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FN', 'FN', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 3, 150, 1, '63', '63');

-- Ligne O: Salaires et traitements
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FO', 'FO', 'Salaires et traitements', 'CHARGES', 'EXPLOITATION', 3, 160, 1, '641', '641');

-- Ligne P: Charges sociales
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FP', 'FP', 'Charges sociales', 'CHARGES', 'EXPLOITATION', 3, 170, 1, '645', '648');

-- Ligne Q: Dotations aux amortissements sur immobilisations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FQ', 'FQ', 'Dotations aux amortissements sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 180, 1, '681', '681');

-- Ligne R: Dotations aux provisions sur immobilisations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR_DOT', 'FR_DOT', 'Dotations aux provisions sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 190, 1, '["6816"]');

-- Ligne S: Dotations aux provisions sur actif circulant
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FS', 'FS', 'Dotations aux provisions sur actif circulant', 'CHARGES', 'EXPLOITATION', 3, 200, 1, '["6817"]');

-- Ligne T: Dotations aux provisions pour risques et charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FT', 'FT', 'Dotations aux provisions pour risques et charges', 'CHARGES', 'EXPLOITATION', 3, 210, 1, '["6815"]');

-- Ligne U: Autres charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FU', 'FU', 'Autres charges', 'CHARGES', 'EXPLOITATION', 3, 220, 1, '65', '65');

-- TOTAL CHARGES D'EXPLOITATION (II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FV', 'FV', 'TOTAL DES CHARGES D''EXPLOITATION (II)', 'CHARGES', 'EXPLOITATION', 2, 230, 1, '{"type":"total_charges_exploitation"}');

-- ============================================================================
-- RÉSULTAT D'EXPLOITATION (GG)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GG', 'GG', '1 – RÉSULTAT D''EXPLOITATION (I – II)', 'RESULTAT', 'EXPLOITATION', 2, 240, 1, '{"type":"resultat_exploitation"}');

-- ============================================================================
-- V. PRODUITS FINANCIERS
-- ============================================================================

-- Ligne V: Produits financiers de participations
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FW', 'FW', 'Produits financiers de participations', 'PRODUITS', 'FINANCIER', 3, 250, 1, '761', '761');

-- Ligne W: Produits des autres valeurs mobilières et créances
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FX', 'FX', 'Produits des autres valeurs mobilières et créances de l''actif immobilisé', 'PRODUITS', 'FINANCIER', 3, 260, 1, '762', '764');

-- Ligne X: Autres intérêts et produits assimilés
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('FY', 'FY', 'Autres intérêts et produits assimilés', 'PRODUITS', 'FINANCIER', 3, 270, 1, '765', '768');

-- Ligne Y: Reprises sur provisions et transferts de charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FZ', 'FZ', 'Reprises sur provisions et transferts de charges', 'PRODUITS', 'FINANCIER', 3, 280, 1, '["786", "796"]');

-- Ligne Z: Différences positives de change
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GA', 'GA', 'Différences positives de change', 'PRODUITS', 'FINANCIER', 3, 290, 1, '766', '766');

-- Ligne AA: Produits nets sur cessions de VMP
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GB', 'GB', 'Produits nets sur cessions de valeurs mobilières de placement', 'PRODUITS', 'FINANCIER', 3, 300, 1, '767', '767');

-- TOTAL PRODUITS FINANCIERS (V)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GC', 'GC', 'TOTAL DES PRODUITS FINANCIERS (V)', 'PRODUITS', 'FINANCIER', 2, 310, 1, '{"type":"total_produits_financiers"}');

-- ============================================================================
-- VI. CHARGES FINANCIÈRES
-- ============================================================================

-- Ligne AB: Dotations financières aux amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GD', 'GD', 'Dotations financières aux amortissements et provisions', 'CHARGES', 'FINANCIER', 3, 320, 1, '686', '686');

-- Ligne AC: Intérêts et charges assimilées
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GE', 'GE', 'Intérêts et charges assimilées', 'CHARGES', 'FINANCIER', 3, 330, 1, '661', '668');

-- Ligne AD: Différences négatives de change
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GF', 'GF', 'Différences négatives de change', 'CHARGES', 'FINANCIER', 3, 340, 1, '666', '666');

-- Ligne AE: Charges nettes sur cessions de VMP
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GG_C', 'GG_C', 'Charges nettes sur cessions de valeurs mobilières de placement', 'CHARGES', 'FINANCIER', 3, 350, 1, '667', '667');

-- TOTAL CHARGES FINANCIÈRES (VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GH', 'GH', 'TOTAL DES CHARGES FINANCIÈRES (VI)', 'CHARGES', 'FINANCIER', 2, 360, 1, '{"type":"total_charges_financieres"}');

-- ============================================================================
-- RÉSULTAT FINANCIER (GV)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GV', 'GV', '2 – RÉSULTAT FINANCIER (V – VI)', 'RESULTAT', 'FINANCIER', 2, 370, 1, '{"type":"resultat_financier"}');

-- ============================================================================
-- RÉSULTAT COURANT AVANT IMPÔTS (GW)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GW', 'GW', '3 – RÉSULTAT COURANT AVANT IMPÔTS', 'RESULTAT', 'COURANT', 2, 380, 1, '{"type":"resultat_courant"}');

-- ============================================================================
-- VII. PRODUITS EXCEPTIONNELS
-- ============================================================================

-- Ligne AF: Produits exceptionnels sur opérations de gestion
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GI', 'GI', 'Produits exceptionnels sur opérations de gestion', 'PRODUITS', 'EXCEPTIONNEL', 3, 390, 1, '771', '771');

-- Ligne AG: Produits exceptionnels sur opérations en capital
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GJ', 'GJ', 'Produits exceptionnels sur opérations en capital', 'PRODUITS', 'EXCEPTIONNEL', 3, 400, 1, '775', '778');

-- Ligne AH: Reprises sur provisions et transferts de charges
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GK', 'GK', 'Reprises sur provisions et transferts de charges', 'PRODUITS', 'EXCEPTIONNEL', 3, 410, 1, '["787", "797"]');

-- TOTAL PRODUITS EXCEPTIONNELS (VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GL', 'GL', 'TOTAL DES PRODUITS EXCEPTIONNELS (VII)', 'PRODUITS', 'EXCEPTIONNEL', 2, 420, 1, '{"type":"total_produits_exceptionnels"}');

-- ============================================================================
-- VIII. CHARGES EXCEPTIONNELLES
-- ============================================================================

-- Ligne AI: Charges exceptionnelles sur opérations de gestion
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GM', 'GM', 'Charges exceptionnelles sur opérations de gestion', 'CHARGES', 'EXCEPTIONNEL', 3, 430, 1, '671', '671');

-- Ligne AJ: Charges exceptionnelles sur opérations en capital
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GN', 'GN', 'Charges exceptionnelles sur opérations en capital', 'CHARGES', 'EXCEPTIONNEL', 3, 440, 1, '675', '678');

-- Ligne AK: Dotations exceptionnelles aux amortissements et provisions
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('GO', 'GO', 'Dotations exceptionnelles aux amortissements et provisions', 'CHARGES', 'EXCEPTIONNEL', 3, 450, 1, '687', '687');

-- TOTAL CHARGES EXCEPTIONNELLES (VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GP', 'GP', 'TOTAL DES CHARGES EXCEPTIONNELLES (VIII)', 'CHARGES', 'EXCEPTIONNEL', 2, 460, 1, '{"type":"total_charges_exceptionnelles"}');

-- ============================================================================
-- RÉSULTAT EXCEPTIONNEL (HI)
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI', 'HI', '4 – RÉSULTAT EXCEPTIONNEL (VII – VIII)', 'RESULTAT', 'EXCEPTIONNEL', 2, 470, 1, '{"type":"resultat_exceptionnel"}');

-- ============================================================================
-- PARTICIPATION ET IMPÔTS
-- ============================================================================

-- Ligne AL: Participation des salariés (IX)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HJ', 'HJ', 'Participation des salariés aux résultats de l''entreprise (IX)', 'CHARGES', 'IMPOTS', 3, 480, 1, '691', '691');

-- Ligne AM: Impôts sur les bénéfices (X)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, compte_debut, compte_fin)
VALUES ('HK', 'HK', 'Impôts sur les bénéfices (X)', 'CHARGES', 'IMPOTS', 3, 490, 1, '695', '698');

-- ============================================================================
-- TOTAUX ET RÉSULTAT NET
-- ============================================================================

-- TOTAL DES PRODUITS
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HL', 'HL', 'TOTAL DES PRODUITS (I + III + V + VII)', 'RESULTAT', 'TOTAL', 1, 500, 1, '{"type":"total_produits"}');

-- TOTAL DES CHARGES
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HM', 'HM', 'TOTAL DES CHARGES (II + IV + VI + VIII + IX + X)', 'RESULTAT', 'TOTAL', 1, 510, 1, '{"type":"total_charges"}');

-- RÉSULTAT NET (Bénéfice ou perte)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HN', 'HN', '5 – BÉNÉFICE OU PERTE', 'RESULTAT', 'NET', 1, 520, 1, '{"type":"resultat_net"}');
