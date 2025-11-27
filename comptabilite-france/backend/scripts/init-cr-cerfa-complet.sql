-- Script d'initialisation du mapping CERFA 2052 complet
-- Basé sur le formulaire officiel DGFiP CERFA 2052-SD

-- Suppression des données existantes
DELETE FROM compte_resultat_mapping;

-- PRODUITS D'EXPLOITATION (I)
-- Ventes de marchandises
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FA', 'FA', 'Ventes de marchandises', 'PRODUITS', 'EXPLOITATION', 3, 10, 1, '["707", "7085", "7097"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FB', 'FB', 'Rabais, remises, ristournes accordés par l''entreprise (à déduire)', 'PRODUITS', 'EXPLOITATION', 3, 11, 1, '["7097"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FC', 'FC', 'Ventes de marchandises nettes', 'PRODUITS', 'EXPLOITATION', 3, 12, 1, '{"type": "calculated", "formula": "FA - FB"}');

-- Production vendue (biens)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FD', 'FD', 'Production vendue (biens)', 'PRODUITS', 'EXPLOITATION', 3, 20, 1, '["701"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FE', 'FE', 'Rabais, remises, ristournes accordés par l''entreprise (à déduire)', 'PRODUITS', 'EXPLOITATION', 3, 21, 1, '["7091"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FF', 'FF', 'Production vendue (biens) nette', 'PRODUITS', 'EXPLOITATION', 3, 22, 1, '{"type": "calculated", "formula": "FD - FE"}');

-- Production vendue (services)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FG', 'FG', 'Production vendue (services)', 'PRODUITS', 'EXPLOITATION', 3, 30, 1, '["706"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FH', 'FH', 'Rabais, remises, ristournes accordés par l''entreprise (à déduire)', 'PRODUITS', 'EXPLOITATION', 3, 31, 1, '["7096"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FI', 'FI', 'Production vendue (services) nette', 'PRODUITS', 'EXPLOITATION', 3, 32, 1, '{"type": "calculated", "formula": "FG - FH"}');

-- Chiffre d'affaires net
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FJ', 'FJ', 'dont à l''exportation', 'PRODUITS', 'EXPLOITATION', 3, 40, 1, '[]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FK', 'FK', 'dont à l''exportation', 'PRODUITS', 'EXPLOITATION', 3, 41, 1, '[]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FL', 'FL', 'Chiffre d''affaires net', 'PRODUITS', 'EXPLOITATION', 2, 42, 1, '{"type": "calculated", "formula": "FC + FF + FI"}');

-- Autres produits d'exploitation
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FM', 'FM', 'Production stockée', 'PRODUITS', 'EXPLOITATION', 3, 50, 1, '["713"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FN', 'FN', 'Production immobilisée', 'PRODUITS', 'EXPLOITATION', 3, 60, 1, '["72"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FO', 'FO', 'Subventions d''exploitation', 'PRODUITS', 'EXPLOITATION', 3, 70, 1, '["74"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FP', 'FP', 'Reprises sur amortissements, dépréciations, provisions et transferts de charges', 'PRODUITS', 'EXPLOITATION', 3, 80, 1, '["781", "791"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FQ', 'FQ', 'Autres produits', 'PRODUITS', 'EXPLOITATION', 3, 90, 1, '["75"]');

-- Total produits d'exploitation (I)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FR', 'FR', 'TOTAL DES PRODUITS D''EXPLOITATION (I)', 'PRODUITS', 'EXPLOITATION', 1, 100, 1, '{"type": "total_produits_exploitation"}');

-- CHARGES D'EXPLOITATION (II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FS', 'FS', 'Achats de marchandises', 'CHARGES', 'EXPLOITATION', 3, 110, 1, '["607"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FT', 'FT', 'Variation de stock de marchandises', 'CHARGES', 'EXPLOITATION', 3, 120, 1, '["6037"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FU', 'FU', 'Achats de matières premières et autres approvisionnements', 'CHARGES', 'EXPLOITATION', 3, 130, 1, '["601", "602"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FV', 'FV', 'Variation de stock de matières premières et approvisionnements', 'CHARGES', 'EXPLOITATION', 3, 140, 1, '["6031", "6032"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FW', 'FW', 'Autres achats et charges externes', 'CHARGES', 'EXPLOITATION', 3, 150, 1, '["604", "605", "606", "61", "62"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FX', 'FX', 'Impôts, taxes et versements assimilés', 'CHARGES', 'EXPLOITATION', 3, 160, 1, '["63"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FY', 'FY', 'Salaires et traitements', 'CHARGES', 'EXPLOITATION', 3, 170, 1, '["641"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('FZ', 'FZ', 'Charges sociales', 'CHARGES', 'EXPLOITATION', 3, 180, 1, '["645"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GA', 'GA', 'Dotations aux amortissements sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 190, 1, '["6811"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GB', 'GB', 'Dotations aux dépréciations sur immobilisations', 'CHARGES', 'EXPLOITATION', 3, 200, 1, '["68161"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GC', 'GC', 'Dotations aux dépréciations sur actif circulant', 'CHARGES', 'EXPLOITATION', 3, 210, 1, '["68173", "68174"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GD', 'GD', 'Dotations aux provisions', 'CHARGES', 'EXPLOITATION', 3, 220, 1, '["6815"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GE', 'GE', 'Autres charges', 'CHARGES', 'EXPLOITATION', 3, 230, 1, '["65"]');

-- Total charges d'exploitation (II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GF', 'GF', 'TOTAL DES CHARGES D''EXPLOITATION (II)', 'CHARGES', 'EXPLOITATION', 1, 240, 1, '{"type": "total_charges_exploitation"}');

-- 1 - Résultat d'exploitation (I - II)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GG', 'GG', '1 - RÉSULTAT D''EXPLOITATION (I - II)', 'CHARGES', 'EXPLOITATION', 1, 250, 1, '{"type": "resultat_exploitation"}');

-- OPÉRATIONS EN COMMUN
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GH', 'GH', 'Bénéfice attribué ou perte transférée (III)', 'PRODUITS', 'COMMUN', 3, 260, 1, '["755"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GI', 'GI', 'Perte supportée ou bénéfice transféré (IV)', 'CHARGES', 'COMMUN', 3, 270, 1, '["655"]');

-- PRODUITS FINANCIERS (V)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GJ', 'GJ', 'Produits financiers de participations', 'PRODUITS', 'FINANCIER', 3, 280, 1, '["761"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GK', 'GK', 'Produits des autres valeurs mobilières et créances de l''actif immobilisé', 'PRODUITS', 'FINANCIER', 3, 290, 1, '["762"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GL', 'GL', 'Autres intérêts et produits assimilés', 'PRODUITS', 'FINANCIER', 3, 300, 1, '["763", "764", "765", "768"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GM', 'GM', 'Reprises sur dépréciations, provisions et transferts de charges', 'PRODUITS', 'FINANCIER', 3, 310, 1, '["786", "796"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GN', 'GN', 'Différences positives de change', 'PRODUITS', 'FINANCIER', 3, 320, 1, '["766"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GO', 'GO', 'Produits nets sur cessions de valeurs mobilières de placement', 'PRODUITS', 'FINANCIER', 3, 330, 1, '["767"]');

-- Total produits financiers (V)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GP', 'GP', 'TOTAL DES PRODUITS FINANCIERS (V)', 'PRODUITS', 'FINANCIER', 1, 340, 1, '{"type": "total_produits_financiers"}');

-- CHARGES FINANCIÈRES (VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GQ', 'GQ', 'Dotations aux amortissements, dépréciations et provisions', 'CHARGES', 'FINANCIER', 3, 350, 1, '["686"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GR', 'GR', 'Intérêts et charges assimilées', 'CHARGES', 'FINANCIER', 3, 360, 1, '["661"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GS', 'GS', 'Différences négatives de change', 'CHARGES', 'FINANCIER', 3, 370, 1, '["666"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GT', 'GT', 'Charges nettes sur cessions de valeurs mobilières de placement', 'CHARGES', 'FINANCIER', 3, 380, 1, '["667"]');

-- Total charges financières (VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GU', 'GU', 'TOTAL DES CHARGES FINANCIÈRES (VI)', 'CHARGES', 'FINANCIER', 1, 390, 1, '{"type": "total_charges_financieres"}');

-- 2 - Résultat financier (V - VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GV', 'GV', '2 - RÉSULTAT FINANCIER (V - VI)', 'CHARGES', 'FINANCIER', 1, 400, 1, '{"type": "resultat_financier"}');

-- 3 - Résultat courant avant impôts (I - II + III - IV + V - VI)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('GW', 'GW', '3 - RÉSULTAT COURANT AVANT IMPÔTS (I - II + III - IV + V - VI)', 'CHARGES', 'FINANCIER', 1, 410, 1, '{"type": "resultat_courant"}');

-- PRODUITS EXCEPTIONNELS (VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HA', 'HA', 'Produits exceptionnels sur opérations de gestion', 'PRODUITS', 'EXCEPTIONNEL', 3, 420, 1, '["771"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HB', 'HB', 'Produits exceptionnels sur opérations en capital', 'PRODUITS', 'EXCEPTIONNEL', 3, 430, 1, '["775", "777"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HC', 'HC', 'Reprises sur dépréciations, provisions et transferts de charges', 'PRODUITS', 'EXCEPTIONNEL', 3, 440, 1, '["787", "797"]');

-- Total produits exceptionnels (VII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HD', 'HD', 'TOTAL DES PRODUITS EXCEPTIONNELS (VII)', 'PRODUITS', 'EXCEPTIONNEL', 1, 450, 1, '{"type": "total_produits_exceptionnels"}');

-- CHARGES EXCEPTIONNELLES (VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HE', 'HE', 'Charges exceptionnelles sur opérations de gestion', 'CHARGES', 'EXCEPTIONNEL', 3, 460, 1, '["671"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HF', 'HF', 'Charges exceptionnelles sur opérations en capital', 'CHARGES', 'EXCEPTIONNEL', 3, 470, 1, '["675"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HG', 'HG', 'Dotations aux amortissements, dépréciations et provisions', 'CHARGES', 'EXCEPTIONNEL', 3, 480, 1, '["687"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HH', 'HH', 'Autres charges exceptionnelles', 'CHARGES', 'EXCEPTIONNEL', 3, 490, 1, '["678"]');

-- Total charges exceptionnelles (VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI_TOTAL', 'HI_TOTAL', 'TOTAL DES CHARGES EXCEPTIONNELLES (VIII)', 'CHARGES', 'EXCEPTIONNEL', 1, 500, 1, '{"type": "total_charges_exceptionnelles"}');

-- 4 - Résultat exceptionnel (VII - VIII)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HI', 'HI', '4 - RÉSULTAT EXCEPTIONNEL (VII - VIII)', 'CHARGES', 'EXCEPTIONNEL', 1, 510, 1, '{"type": "resultat_exceptionnel"}');

-- Autres éléments
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HJ', 'HJ', 'Participation des salariés (IX)', 'CHARGES', 'AUTRE', 3, 520, 1, '["691"]');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HK', 'HK', 'Impôts sur les bénéfices (X)', 'CHARGES', 'AUTRE', 3, 530, 1, '["695"]');

-- Totaux généraux
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HL', 'HL', 'TOTAL DES PRODUITS (I + V + VII)', 'PRODUITS', 'TOTAL', 1, 540, 1, '{"type": "total_produits"}');

INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HM', 'HM', 'TOTAL DES CHARGES (II + IV + VI + VIII + IX + X)', 'CHARGES', 'TOTAL', 1, 550, 1, '{"type": "total_charges"}');

-- 5 - Résultat net (Bénéfice ou perte)
INSERT INTO compte_resultat_mapping (code_cerfa, code_poste, ligne_libelle, section, categorie, niveau, ordre_affichage, actif, comptes_specifiques)
VALUES ('HN', 'HN', '5 - BÉNÉFICE OU PERTE', 'CHARGES', 'TOTAL', 1, 560, 1, '{"type": "resultat_net"}');
