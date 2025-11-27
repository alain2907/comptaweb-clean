-- Mapping EXACT CERFA 2052-SD selon votre référence finale
DELETE FROM compte_resultat_mapping;

-- ============================================================================
-- I. PRODUITS D'EXPLOITATION
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FA', 'FA', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 3, 10, 1, '["707", "7085", "7097"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FD', 'FD', 'Production vendue - biens', 'PRODUITS', 'EXPLOITATION', 3, 20, 1, '["701", "702", "703", "704", "705", "7086", "7087", "7096"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FG', 'FG', 'Production vendue - services', 'PRODUITS', 'EXPLOITATION', 3, 30, 1, '["706", "7081", "7082", "7083"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FM', 'FM', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 3, 40, 1, '["71"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FN', 'FN', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 3, 50, 1, '["72"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FO', 'FO', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 60, 1, '["74"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FP', 'FP', 'Reprises sur amortissements et provisions, transferts de charges', 'PRODUITS', 'EXPLOITATION', 3, 70, 1, '["781", "791"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FQ', 'FQ', 'Autres produits d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 80, 1, '["75"]');

-- TOTAL PRODUITS EXPLOITATION (I)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR', 'FR', 'TOTAL DES PRODUITS D''EXPLOITATION (I)', 'PRODUITS', 'EXPLOITATION', 2, 90, 1, '{"type":"total_produits_exploitation"}');

-- ============================================================================
-- II. CHARGES D'EXPLOITATION
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FS', 'FS', 'Achats de marchandises', 'CHARGES', 'EXPLOITATION', 3, 100, 1, '["607"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FT', 'FT', 'Variation de stocks (marchandises)', 'CHARGES', 'EXPLOITATION', 3, 110, 1, '["6037"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FU', 'FU', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 3, 120, 1, '["601", "602", "6031", "6032", "6038"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FV', 'FV', 'Variation de stocks (matières premières et approvisionnements)', 'CHARGES', 'EXPLOITATION', 3, 130, 1, '["6031", "6032", "6038"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FW', 'FW', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 3, 140, 1, '["604", "605", "606", "61", "62"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FX', 'FX', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 3, 150, 1, '["63"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FY', 'FY', 'Salaires et traitements', 'CHARGES', 'EXPLOITATION', 3, 160, 1, '["641"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FZ', 'FZ', 'Charges sociales', 'CHARGES', 'EXPLOITATION', 3, 170, 1, '["645", "647", "648"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GA', 'GA', 'Dotations aux amortissements sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 180, 1, '["6811"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GB', 'GB', 'Dotations aux provisions sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 190, 1, '["6815", "6816", "6817"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GE', 'GE', 'Autres charges d''exploitation', 'CHARGES', 'EXPLOITATION', 3, 200, 1, '["65"]');

-- TOTAL CHARGES EXPLOITATION (II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GF', 'GF', 'TOTAL DES CHARGES D''EXPLOITATION (II)', 'CHARGES', 'EXPLOITATION', 2, 210, 1, '{"type":"total_charges_exploitation"}');

-- ============================================================================
-- RÉSULTAT D'EXPLOITATION
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GG', 'GG', '1 – RÉSULTAT D''EXPLOITATION (I – II)', 'RESULTAT', 'EXPLOITATION', 2, 220, 1, '{"type":"resultat_exploitation"}');

-- ============================================================================
-- V. PRODUITS FINANCIERS
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GJ', 'GJ', 'Produits financiers de participations', 'PRODUITS', 'FINANCIER', 3, 230, 1, '["761"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GK', 'GK', 'Produits des autres valeurs mobilières et créances', 'PRODUITS', 'FINANCIER', 3, 240, 1, '["762"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GL', 'GL', 'Autres intérêts et produits assimilés', 'PRODUITS', 'FINANCIER', 3, 250, 1, '["763", "764"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GM', 'GM', 'Reprises sur provisions et transferts de charges (financier)', 'PRODUITS', 'FINANCIER', 3, 260, 1, '["786"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GN', 'GN', 'Différences positives de change', 'PRODUITS', 'FINANCIER', 3, 270, 1, '["766"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GO', 'GO', 'Produits nets sur cessions de VMP', 'PRODUITS', 'FINANCIER', 3, 280, 1, '["767"]');

-- TOTAL PRODUITS FINANCIERS (V)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GP', 'GP', 'TOTAL DES PRODUITS FINANCIERS (V)', 'PRODUITS', 'FINANCIER', 2, 290, 1, '{"type":"total_produits_financiers"}');

-- ============================================================================
-- VI. CHARGES FINANCIÈRES
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GQ', 'GQ', 'Dotations financières aux amortissements et provisions', 'CHARGES', 'FINANCIER', 3, 300, 1, '["686"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GR', 'GR', 'Intérêts et charges assimilées', 'CHARGES', 'FINANCIER', 3, 310, 1, '["661", "664", "665"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GS', 'GS', 'Différences négatives de change', 'CHARGES', 'FINANCIER', 3, 320, 1, '["666"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GT', 'GT', 'Charges nettes sur cessions de VMP', 'CHARGES', 'FINANCIER', 3, 330, 1, '["667"]');

-- TOTAL CHARGES FINANCIÈRES (VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GU', 'GU', 'TOTAL DES CHARGES FINANCIÈRES (VI)', 'CHARGES', 'FINANCIER', 2, 340, 1, '{"type":"total_charges_financieres"}');

-- ============================================================================
-- RÉSULTAT FINANCIER
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GV', 'GV', '2 – RÉSULTAT FINANCIER (V – VI)', 'RESULTAT', 'FINANCIER', 2, 350, 1, '{"type":"resultat_financier"}');

-- ============================================================================
-- RÉSULTAT COURANT
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GW', 'GW', '3 – RÉSULTAT COURANT AVANT IMPÔTS', 'RESULTAT', 'COURANT', 2, 360, 1, '{"type":"resultat_courant"}');

-- ============================================================================
-- VII. PRODUITS EXCEPTIONNELS
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HA', 'HA', 'Produits exceptionnels sur opérations de gestion', 'PRODUITS', 'EXCEPTIONNEL', 3, 370, 1, '["771"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HB', 'HB', 'Produits exceptionnels sur opérations en capital', 'PRODUITS', 'EXCEPTIONNEL', 3, 380, 1, '["775"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HC', 'HC', 'Reprises sur provisions et transferts de charges (exceptionnel)', 'PRODUITS', 'EXCEPTIONNEL', 3, 390, 1, '["787"]');

-- TOTAL PRODUITS EXCEPTIONNELS (VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HD', 'HD', 'TOTAL DES PRODUITS EXCEPTIONNELS (VII)', 'PRODUITS', 'EXCEPTIONNEL', 2, 400, 1, '{"type":"total_produits_exceptionnels"}');

-- ============================================================================
-- VIII. CHARGES EXCEPTIONNELLES
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HF', 'HF', 'Charges exceptionnelles sur opérations de capital', 'CHARGES', 'EXCEPTIONNEL', 3, 410, 1, '["675"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HG', 'HG', 'Charges exceptionnelles sur opérations de gestion', 'CHARGES', 'EXCEPTIONNEL', 3, 420, 1, '["671", "672", "678"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HH', 'HH', 'Dotations exceptionnelles aux amortissements et provisions', 'CHARGES', 'EXCEPTIONNEL', 3, 430, 1, '["687"]');

-- TOTAL CHARGES EXCEPTIONNELLES (VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI_TOTAL', 'HI_TOTAL', 'TOTAL DES CHARGES EXCEPTIONNELLES (VIII)', 'CHARGES', 'EXCEPTIONNEL', 2, 440, 1, '{"type":"total_charges_exceptionnelles"}');

-- ============================================================================
-- RÉSULTAT EXCEPTIONNEL
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI', 'HI', '4 – RÉSULTAT EXCEPTIONNEL (VII – VIII)', 'RESULTAT', 'EXCEPTIONNEL', 2, 450, 1, '{"type":"resultat_exceptionnel"}');

-- ============================================================================
-- PARTICIPATION ET IMPÔTS
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HJ', 'HJ', 'Participation des salariés (IX)', 'CHARGES', 'IMPOTS', 3, 460, 1, '["691"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('X', 'X', 'Impôts sur les bénéfices (X)', 'CHARGES', 'IMPOTS', 3, 470, 1, '["695", "698"]');

-- ============================================================================
-- TOTAUX ET RÉSULTAT NET
-- ============================================================================

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HL', 'HL', 'TOTAL DES PRODUITS (I + III + V + VII)', 'RESULTAT', 'TOTAL', 1, 480, 1, '{"type":"total_produits"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HM', 'HM', 'TOTAL DES CHARGES (II + IV + VI + VIII + IX + X)', 'RESULTAT', 'TOTAL', 1, 490, 1, '{"type":"total_charges"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HN', 'HN', '5 – BÉNÉFICE OU PERTE', 'RESULTAT', 'NET', 1, 500, 1, '{"type":"resultat_net"}');
