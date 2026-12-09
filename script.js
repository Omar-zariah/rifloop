(() => {
  'use strict';
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  /* ═════════════════════════════════════════════════════════════════════════
     0. MODERN CREATIVE STACK: LENIS SMOOTH SCROLL & GSAP SCROLLTRIGGER
     ═════════════════════════════════════════════════════════════════════════ */
  let lenis = null;
  const hasGSAP = typeof gsap !== 'undefined';
  const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';
  const hasScrollTo = typeof ScrollToPlugin !== 'undefined';
  const hasFlip = typeof Flip !== 'undefined';
  const hasSplitType = typeof SplitType !== 'undefined';

  if (hasGSAP) {
    if (hasScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (hasScrollTo) gsap.registerPlugin(ScrollToPlugin);
    if (hasFlip) gsap.registerPlugin(Flip);
  }

  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    try {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        infinite: false
      });

      if (hasGSAP && hasScrollTrigger) {
        lenis.on('scroll', () => {
          ScrollTrigger.update();
          renderScroll();
        });
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        lenis.on('scroll', renderScroll);
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    } catch (e) {
      console.warn('Lenis init skipped:', e);
    }
  }

  // Unified smooth scroll helper (Lenis -> GSAP ScrollToPlugin -> native)
  function smoothScrollTo(target, offsetY = -30) {
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: offsetY, duration: 1.2 });
    } else if (hasGSAP && hasScrollTo && !prefersReducedMotion) {
      gsap.to(window, { scrollTo: { y: target, offsetY: Math.abs(offsetY) }, duration: 1.15, ease: 'power3.inOut' });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  }

  // Accessible smooth anchor navigation via Lenis / ScrollToPlugin
  all('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        smoothScrollTo(target, -30);
      }
    });
  });

  const header = one('#header'), menuToggle = one('#menuToggle'), nav = one('#mainNav');
  const localeSelect = one('#locale');
  const originalContent = new Map(all('[data-t]').map(el => [el, el.textContent]));

  const phases = {
    en: ['Groundworks', 'Duct infrastructure', 'Cable installation', 'Fusion splicing', 'Testing & measurement', 'Final connectivity'],
    fr: ['Terrassement', 'Infrastructure de gaines', 'Installation de câbles', 'Soudure par fusion', 'Tests & mesures', 'Connectivité finale'],
    nl: ['Grondwerken', 'Buisinfrastructuur', 'Kabelinstallatie', 'Fusielassen', 'Tests & metingen', 'Eindconnectiviteit']
  };

  const translations = {
    fr: {
      navHome: 'Accueil', navAbout: 'Entreprise', navServices: 'Services', navSectors: 'Secteurs', navProjects: 'Projets', navContact: 'Contact', navMethod: 'Notre méthode', navFilm: 'Notre travail', navFootage: 'Vidéos de terrain', navNetwork: 'Le réseau', navCta: 'Demander un devis',
      heroTag: 'INFRASTRUCTURE FIBRE OPTIQUE / BELGIQUE', heroPrelude: 'GÉNIE CIVIL · GAINES · SOUFFLAGE · SOUDURE · TESTS', heroLine1: 'Nous bâtissons', heroLine2: 'le monde entre.', heroBody: 'Du génie civil au déploiement optique, nous construisons l’infrastructure qui rend la connectivité possible.', heroExplore: 'Explorer notre expertise', heroSecondary: 'Démarrer un projet',
      scrollHeroPrompt: 'DÉFILER POUR SUIVRE L’INSTALLATION',
      heroSeqTag: 'SÉQUENCE D’INSTALLATION',
      heroStage1: 'Tranchées',
      heroStage1Desc: 'Terrassement, micro-tranchées, chambres souterraines et préparation du tracé.',
      heroStage2: 'Soufflage de câble',
      heroStage2Desc: 'Soufflage assisté par air de microcâbles optiques dans des gaines protégées.',
      heroStage3: 'Soudure optique',
      heroStage3Desc: 'Soudure par fusion haute précision et gestion ordonnée des cassettes.',
      heroStage4: 'Tests & mesures',
      heroStage4Desc: 'Traces OTDR bidirectionnelles, mesure de perte optique et certification.',
      heroStage5: 'Connecté',
      heroStage5Desc: 'Liaison optique active, intégration en baie et signal haute vitesse en ligne.', heroSecondary: 'Discuter de votre projet', heroStatus: 'SUR LE TERRAIN. DANS LE DÉTAIL.', scroll: 'DÉFILER POUR DÉCOUVRIR',
      lifecycleTag: 'CYCLE DE VIE FIBRE OPTIQUE DE A À Z', lifecycleSub: 'TERRASSEMENT → GAINES → SOUFFLAGE → SOUDURE → TESTS → CONNECTIVITÉ',
      lc1Title: 'Terrassement', lc1Body: 'Tranchées, excavations, micro-tranchées, chambres et remise en état du site.',
      lc2Title: 'Réseaux de gaines', lc2Body: 'Microtubes et multigaines conçus pour un cheminement optimisé.',
      lc3Title: 'Soufflage de câble', lc3Body: 'Soufflage assisté par air et tirage de microcâbles optiques.',
      lc4Title: 'Soudure optique', lc4Body: 'Préparation, épissurage, boîtiers de jonction et organisation en cassette.',
      lc5Title: 'Tests OTDR', lc5Body: 'Perte optique, continuité, localisation de défaut et rapport technique.',
      lc6Title: 'Connectivité', lc6Body: 'Panneaux de brassage, baies en salle serveur, nœuds télécom et liens finaux.',
      storyTag: 'SÉQUENCE TERRAIN', storyHeading: 'Cinq étapes du terrain au signal.',
      storyStage1: 'Tranchées', storyStage2: 'Pose de gaines', storyStage3: 'Soufflage de câble', storyStage4: 'Soudure optique', storyStage5: 'Tests & mesures',
      manifestoTag: 'À PROPOS DE RIFLOOP', manifestoLine1: 'Infrastructure', manifestoLine2: 'qui connecte.', manifestoBody: 'RIFLOOP assure des services complets d’infrastructure fibre optique — du génie civil aux réseaux de gaines souterrains, au soufflage, à la soudure, aux tests OTDR et à la connectivité en datacenter.', manifestoLink: 'Découvrir nos services',
      expertiseTag: 'SERVICES TECHNIQUES', expertiseLine1: 'Sept disciplines.', expertiseLine2: 'Un seul niveau.', expertiseBody: 'Du génie civil souterrain aux baies haute densité, chaque phase est réalisée avec rigueur technique.',
      serviceOne: 'Génie civil et tranchées', serviceOneBody: 'Terrassement général, micro-tranchées, réseaux de microtubes et multigaines, chambres souterraines et remise en état complète du site.',
      serviceTwo: 'Soufflage et installation de câble', serviceTwoBody: 'Soufflage assisté par air, tirage de câble, déploiement de microcâbles et extensions de réseaux de distribution.',
      serviceThree: 'Soudure optique et terminaison', serviceThreeBody: 'Préparation des fibres, épissurage par fusion, boîtiers de jonction, installation d’ODF, panneaux de brassage et gestion disciplinée des cassettes.',
      serviceFour: 'Tests et mesures', serviceFourBody: 'Traces OTDR, puissance optique et source lumineuse, contrôles de continuité, localisation de défaut et rapport technique.',
      serviceFive: 'Infrastructure fibre en datacenter', serviceFiveBody: 'Câblage fibre en salle serveur, intégration ODF et baies, panneaux de brassage, brassages croisés et gestion haute densité.',
      serviceSix: 'Déploiement réseau télécom', serviceSixBody: 'Infrastructure fibre pour opérateurs télécom, ISP, réseaux FTTH/FTTB, projets d’infrastructure publics et industriels.',
      serviceSeven: 'Installations business et privées', serviceSevenBody: 'Connexions fibre privées, installations fibre en entreprise, câblage réseau commercial, dépannage et extensions.',
      cinemaMode: 'MODE CINÉMA', cinemaExpand: 'MODE THÉÂTRE',
      processTag: 'LE PARCOURS D’INSTALLATION EN 6 ÉTAPES', processLine1: 'Du sol', processLine2: 'à la connexion.', processBody: 'Faites défiler les étapes : chaque phase révèle une nouvelle couche du réseau.', diagramTag: 'SCHÉMA D’INSTALLATION INTERACTIF', diagramStage: 'ÉTAPE EN COURS',
      stepOne: 'Comprendre le terrain.', stepOneBody: 'Le tracé avant tout. Accès, contraintes, cheminements disponibles et méthodes de pose adaptées.',
      stepTwo: 'Créer le chemin.', stepTwoBody: 'Préparer les gaines et protections pour un passage optimal du câble.',
      stepThree: 'Déployer la fibre.', stepThreeBody: 'Installer les câbles dans le réseau préparé selon le site et la conception réseau.',
      stepFour: 'Épisser et terminer.', stepFourBody: 'Réaliser les soudures, boîtiers, ODFs et connexions patch cord avec rigueur.',
      stepFive: 'Tester et mesurer.', stepFiveBody: 'Traces OTDR, perte optique, localisation de défaut et documentation complète.',
      stepSix: 'Connecter et livrer.', stepSixBody: 'Intégrer dans le datacenter, nœuds télécom ou réseau d’accès — livraison et mise en service.',
      sectorsTag: 'SECTEURS ET TYPES DE CLIENTS', sectorsLine1: 'Des projets à grande échelle', sectorsLine2: 'aux installations spécialisées.', sectorsBody: 'RIFLOOP intervient pour opérateurs, contractants d’infrastructure, datacenters, entreprises et clients privés.',
      sectorOne: 'Opérateurs télécom', sectorOneBody: 'Déploiements FTTH/FTTB, extensions de réseau et maintenance pour opérateurs fibre.',
      sectorTwo: 'Contractants infrastructure', sectorTwoBody: 'Sous-traitance technique spécialisée pour bureaux d’études et contractants en infrastructure.',
      sectorThree: 'Datacenters', sectorThreeBody: 'Câblage fibre haute densité, intégration ODF et infrastructure interne pour salles serveurs.',
      sectorFour: 'Commercial et industriel', sectorFourBody: 'Installations fibre d’entreprise, câblage structuré et connectivité réseau pour sites commerciaux et industriels.',
      sectorFive: 'Privé', sectorFiveBody: 'Raccordements fibre résidentiels, installations intérieures et dépannage pour clients privés.',
      projectsTag: 'BLUEPRINT DE PROJETS', projectsLine1: 'De la conception', projectsLine2: 'à la livraison.', projectsBody: 'Des exemples d’envergures et de types de projets que RIFLOOP est équipé pour réaliser.',
      projectsNotice: 'CES ENTRÉES SONT DES EXEMPLES DE MISE EN PAGE — PAS DES RÉFÉRENCES CLIENTS',
      projOneTitle: 'Réseau de distribution FTTH urbain', projTwoTitle: 'Infrastructure datacenter à haute densité', projThreeTitle: 'Extension de réseau souterrain',
      contactLine1: 'Un réseau', contactLine2: 'à construire ?', contactBody: 'Vous préparez un réseau FTTH ou cherchez un partenaire d’installation ? Parlez-nous de votre projet.', contactButton: 'Discutons de votre projet',
      formTag: 'DEMANDE DE DEVIS', formName: 'VOTRE NOM *', formCompany: 'ENTREPRISE (OPTIONNEL)', formEmail: 'E-MAIL PROFESSIONNEL *', formPhone: 'TÉLÉPHONE (OPTIONNEL)', formService: 'TYPE DE PROJET', formLocation: 'LOCALISATION DU PROJET', formMessage: 'DESCRIPTION DU PROJET *',
      optionGeneral: 'Choisir un service', optionCivil: 'Génie civil / tranchées', optionDuct: 'Réseaux de gaines', optionBlowing: 'Soufflage de câble', optionSplicing: 'Soudure / terminaison', optionTesting: 'Tests / mesures', optionDatacenter: 'Infrastructure datacenter', optionTelecom: 'Déploiement télécom', optionBusiness: 'Installation business / privée', optionOther: 'Autre',
      formSubmit: 'DEMANDER UN DEVIS', formNote: 'Ouvre votre messagerie. Aucune donnée n’est enregistrée ici.',
      footerTag: 'L’infrastructure derrière chaque connexion.', footerContact: 'Nous contacter', footerDisclosure: 'LES VISUELS DE FOND SONT GÉNÉRÉS PAR IA. LES VIDÉOS EXTERNES APPARTIENNENT À LEURS ÉDITEURS ET NE REPRÉSENTENT PAS DES CHANTIERS RIFLOOP.', backTop: 'REMONTER ↑',
      atlasTag: 'SECTEURS ET TYPES DE CLIENTS', atlasLine1: 'Conçu pour les opérateurs,', atlasLine2: 'entreprises et sites.', atlasIntro: 'RIFLOOP accompagne les grands déploiements télécoms ainsi que les entrepreneurs civils, datacenters, entreprises et clients privés.', atlasConsoleTag: 'SECTEURS CLIENTS / EXPLORATION', atlasCurrent: 'SECTEUR CLIENT ACTIF', atlasHint: 'DÉFILER POUR EXPLORER LES SECTEURS', atlasStageOne: 'Opérateurs télécom.', atlasStageOneBody: 'Déploiement FTTH/FTTB, génie civil souterrain, soufflage de câble, soudure par fusion, tests OTDR et support réseau.', atlasStageTwo: 'Entrepreneurs infrastructure.', atlasStageTwoBody: 'Équipes techniques spécialisées et exécution optique intégrées aux chantiers des entrepreneurs civils et bureaux d’études.', atlasStageThree: 'Datacenters.', atlasStageThreeBody: 'Câblage fibre haute densité, intégration ODF et baies de brassage, interconnexions et montées en capacité.', atlasStageFour: 'Clients commerciaux et privés.', atlasStageFourBody: 'Réseaux fibre de campus, dorsales d’immeubles, liaisons privées dédiées, terminaison et dépannage optique ciblé.', atlasEnd: 'Une exécution fibre adaptée aux opérateurs, partenaires, datacenters et sites privés.', atlasCta: 'Parlons de votre déploiement', fieldSwitchOne: 'TRANCHÉE', fieldSwitchTwo: 'SOUFFLAGE', fieldSwitchThree: 'SOUDURE', fieldSwitchFour: 'EXTÉRIEUR',
      fieldTag: 'VIDÉOS RÉELLES / SUR LE TERRAIN', fieldLine1: 'Voir le travail.', fieldLine2: 'Comprendre l’échelle.', fieldIntro: 'Du microtranchage à la dernière soudure, découvrez de véritables techniques de pose filmées par des éditeurs indépendants. Faites défiler pour changer de vidéo.', fieldExplore: 'Explorer les vidéos', fieldPlayerTag: 'VIDÉOS RÉELLES DE POSE', fieldFootageNote: 'VIDÉO EXTERNE · ÉDITEUR ORIGINAL', fieldLoad: 'ACTIVER LES VIDÉOS', fieldConsent: 'Charge une vidéo YouTube ou Vimeo. Le fournisseur peut utiliser des cookies. Le son est disponible dans son lecteur.', fieldSourceLabel: 'SOURCE INDÉPENDANTE', fieldOpenSource: 'VOIR SUR LA PLATEFORME', fieldScrollHint: 'DÉFILER POUR CHANGER DE VIDÉO', fieldNoProjects: 'VIDÉOS APPARTENANT AUX ÉDITEURS — PAS DES CHANTIERS RIFLOOP', fieldOneTag: 'CRÉER LE TRACÉ', fieldOne: 'Une ligne sous la ville.', fieldOneBody: 'Le microtranchage crée un passage étroit pour les infrastructures optiques, avec soin apporté aux contraintes de voirie et à la remise en état.', fieldTwoTag: 'DÉPLOYER LA FIBRE', fieldTwo: 'Des mètres de précision.', fieldTwoBody: 'Le soufflage associe une avance mécanique contrôlée et de l’air comprimé pour accompagner le câble dans une gaine préparée.', fieldThreeTag: 'ÉTABLIR LA LIAISON', fieldThree: 'Relier la lumière.', fieldThreeBody: 'La soudure par fusion exige la préparation des fibres, un alignement précis, leur protection et un rangement soigné en cassette.', fieldFourTag: 'TRAVAILLER AVEC SOIN', fieldFour: 'Chaque détail compte.', fieldFourBody: 'Découvrez les bonnes pratiques de soufflage, tirage et pose aérienne et les précautions pour éviter les dommages.', fieldMoreTag: 'PLUS / VIDÉOS TECHNIQUES', fieldLibraryTitle: 'Explorer les vidéothèques.', fieldLibraryBody: 'D’autres démonstrations techniques et vidéos de chantier provenant d’éditeurs spécialisés. Il ne s’agit pas de références clients RIFLOOP.', fieldCardOne: 'Soudure optique et outils', fieldCardTwo: 'Installation et interventions terrain',
      filmTag: 'LA PRÉCISION HUMAINE', filmEyebrow: 'L’ART DE LA PRÉCISION', filmLine1: 'Chaque fibre.', filmLine2: 'Chaque détail.', filmBody: 'Derrière chaque signal optique, des décisions, des gestes techniques et un travail méticuleux.',
      workTag: 'REGARDER DE PLUS PRÈS', workLine1: 'Un réseau.', workLine2: 'Plusieurs métiers.', workBody: 'Un aperçu des matériaux, méthodes et gestes qui font fonctionner l’internet physique.', railOne: 'Cheminements réseau', railTwo: 'Précision optique', railThree: 'Le dernier millimètre', railHint: 'DÉFILER POUR DÉCOUVRIR',
      valuesTag: 'NOTRE APPROCHE', valuesLine1: 'Bien construire.', valuesLine2: 'Pour durer.', valuesBody: 'Un bon déploiement commence par les détails : préparation, discipline technique et coordination responsable.', valueOne: 'Une logique de terrain', valueOneBody: 'Des décisions adaptées aux contraintes réelles du chantier.', valueTwo: 'Précision technique', valueTwoBody: 'De l’attention à chaque soudure, parcours et mesure.', valueThree: 'Coordination claire', valueThreeBody: 'Des missions définies, un dialogue transparent et une réception organisée.',
      contactTag: 'PRÊTS À ÉCHANGER', contactLine1: 'Un réseau', contactLine2: 'à construire ?', contactBody: 'Vous préparez un réseau FTTH ou recherchez un partenaire pour la pose ? Parlez-nous de votre projet.', contactButton: 'Parlons de votre projet', formTag: 'DEMANDE DE PROJET', formName: 'VOTRE NOM *', formEmail: 'E-MAIL PROFESSIONNEL *', formService: 'VOTRE BESOIN', formMessage: 'DÉTAILS DU PROJET *', optionGeneral: 'Choisir un service', optionDuct: 'FTTH / génie civil et gaines', optionBlowing: 'Microgaines / soufflage', optionSplicing: 'Soudure / terminaison', optionTesting: 'Tests / documentation', formSubmit: 'PRÉPARER L’E-MAIL', formNote: 'Ouvre votre messagerie. Aucune donnée n’est enregistrée ici.', footerTag: 'L’infrastructure derrière chaque connexion.', footerContact: 'Nous contacter', footerDisclosure: 'LES VISUELS DE FOND SONT GÉNÉRÉS PAR IA. LES VIDÉOS EXTERNES APPARTIENNENT À LEURS ÉDITEURS ET NE REPRÉSENTENT PAS DES CHANTIERS RIFLOOP.', backTop: 'REMONTER ↑',
      installTag: 'SÉQUENCE DE DÉPLOIEMENT TERRAIN', installTitle: 'De la tranchée au raccordement', installSubtitle: 'Suivez le déploiement complet sur le terrain, du repérage à la livraison optique vérifiée.',
      installStage1: 'Repérage & Planification', installStage2: 'Tranchées', installStage3: 'Pose de gaines', installStage4: 'Remblayage', installStage5: 'Soufflage fibre', installStage6: 'Soudure', installStage7: 'Tests & Livraison',
      installStage1Desc: 'Chaque grand réseau commence avant le premier coup de scie. Nous cartographions les impétrants, implantons les chambres et concevons un tracé urbain sans perturbation.',
      installStage2Desc: 'Des lignes nettes dans la voirie. Le micro-tranchage de précision ouvre un corridor étroit et maîtrisé, pensé pour une pose rapide et un impact minimal.',
      installStage3Desc: 'Construire l’autoroute souterraine de demain. Les microgaines repérées sont posées à profondeur pour protéger des décennies de capacité optique.',
      installStage4Desc: 'Refermer la rue, sécuriser le tracé. Remblayage technique, compactage et remise en état laissent la voirie impeccable et les chambres prêtes.',
      installStage5Desc: 'L’air comprimé rencontre la précision optique. Les microcâbles glissent sans tension sur des kilomètres de gaine, sans contrainte sur la fibre.',
      installStage6Desc: 'Aligner des cœurs de verre plus fins qu’un cheveu. La soudure par fusion au micron et le rangement en cassette garantissent une atténuation minimale.',
      installStage7Desc: 'De la lumière vérifiée de bout en bout. Les mesures OTDR bidirectionnelles et tests de puissance certifient chaque liaison prête pour la mise en service.'
    },
    nl: {
      navHome: 'Home', navAbout: 'Over ons', navServices: 'Diensten', navSectors: 'Sectoren', navProjects: 'Projecten', navContact: 'Contact', navMethod: 'Onze werkwijze', navFilm: 'Het werk', navFootage: 'Echte werfvideo’s', navNetwork: 'Het netwerk', navCta: 'Offerte aanvragen',
      heroTag: 'GLASVEZELINFRASTRUCTUUR / BELGIË', heroPrelude: 'GRONDWERKEN · BUIZEN · BLAZEN · LASSEN · TESTEN', heroLine1: 'Wij bouwen', heroLine2: 'de wereld ertussen.', heroBody: 'Van civiele werken tot glasvezeluitrol: wij bouwen de infrastructuur die connectiviteit mogelijk maakt.', heroExplore: 'Bekijk onze expertise', heroSecondary: 'Start een project',
      scrollHeroPrompt: 'SCROLL OM DE INSTALLATIE TE VOLGEN',
      heroSeqTag: 'INSTALLATIESEQUENTIE',
      heroStage1: 'Sleufwerken',
      heroStage1Desc: 'Graafwerken, microtrenching, kamers en tracévoorbereiding.',
      heroStage2: 'Kabelblazen',
      heroStage2Desc: 'Luchtondersteund blazen van optische microkabels door buizen.',
      heroStage3: 'Fusielassen',
      heroStage3Desc: 'Precisie-fusielassen en ordelijk beheer van de lascassettes.',
      heroStage4: 'OTDR-meting',
      heroStage4Desc: 'Bidirectionele OTDR-meting, optisch verlies en gecertificeerd rapport.',
      heroStage5: 'Verbonden',
      heroStage5Desc: 'Actieve optische verbinding, patchpanelen en netwerk online.', heroSecondary: 'Bespreek uw project', heroStatus: 'TERREINGERICHT. OOG VOOR DETAIL.', scroll: 'SCROLL OM TE ONTDEKKEN',
      lifecycleTag: 'VOLLEDIGE GLASVEZEL LEVENSCYCLUS', lifecycleSub: 'GRONDWERKEN → BUIZEN → BLAZEN → LASSEN → TESTEN → CONNECTIVITEIT',
      lc1Title: 'Grondwerken', lc1Body: 'Graafwerken, microtrenching, buiskamers en volledig siteherstel.',
      lc2Title: 'Buissystemen', lc2Body: 'Microduct- en multiductpaden voor een overzichtelijk kabeltraject.',
      lc3Title: 'Kabelblazen', lc3Body: 'Luchtondersteund blazen en trekken van optische microkabels.',
      lc4Title: 'Fusielassen', lc4Body: 'Vezelvoorbereiding, laswerk, verbindingsdozen en ODF-cassettebeheer.',
      lc5Title: 'OTDR-meting', lc5Body: 'Optisch verlies, continuïteit, foutlokalisatie en technisch rapport.',
      lc6Title: 'Connectiviteit', lc6Body: 'Patchpanelen, serverroomrekken, telecomknooppunten en eindkoppelingen.',
      storyTag: 'VELDSEQUENTIE', storyHeading: 'Vijf fasen van grond tot signaal.',
      storyStage1: 'Sleufwerken', storyStage2: 'Buisinstallatie', storyStage3: 'Kabelblazen', storyStage4: 'Laswerk', storyStage5: 'Testen',
      manifestoTag: 'OVER RIFLOOP', manifestoLine1: 'Infrastructuur', manifestoLine2: 'die verbindt.', manifestoBody: 'RIFLOOP levert complete glasvezelinfrastructuur en technische installatiediensten — van civiele sleufwerken en ondergrondse buisnetwerken tot kabelblazen, fusielassen, OTDR-meting en datacentervlakken.', manifestoLink: 'Ontdek onze diensten',
      expertiseTag: 'TECHNISCHE DIENSTEN', expertiseLine1: 'Zeven disciplines.', expertiseLine2: 'Één standaard.', expertiseBody: 'Van ondergrondse burgerlijke techniek tot hoogdichte serverkasten: elke fase uitgevoerd met technische discipline.',
      serviceOne: 'Grondwerken en sleufwerken', serviceOneBody: 'Algemeen graafwerk, microtrenching, microduct- en multiductnetwerken, ondergrondse kamers en volledig siteherstel.',
      serviceTwo: 'Kabelblazen en installatie', serviceTwoBody: 'Luchtondersteund blazen, kabeltrekken, microkabelinstallatie en uitbreiding van distributienetwerken.',
      serviceThree: 'Fusielassen en afmontage', serviceThreeBody: 'Vezelvoorbereiding, fusielassen, verbindingsdozen, ODF-installatie, patchpanelen en nauwgezet cassettebeheer.',
      serviceFour: 'Testen en meting', serviceFourBody: 'OTDR-traces, optisch vermogen en lichtbron, continuïteitscontrole, foutlokalisatie en technische rapportage.',
      serviceFive: 'Glasvezelinfrastructuur datacenter', serviceFiveBody: 'Glasvezelbekabeling in serverruimten, ODF- en rekintegratie, patchpanelen, kruisverbindingen en hoogdicht kabelbeheer.',
      serviceSix: 'Telecomnetwerkuitrol', serviceSixBody: 'Glasvezelinfrastructuur voor telecomoperatoren, ISP’s, FTTH/FTTB-netwerken, publieke en industriële infrastructuurprojecten.',
      serviceSeven: 'Zakelijke en privé-installaties', serviceSevenBody: 'Privéaansluitingen, zakelijke glasvezelinstallaties, commercieel netwerkbekabeling, probleemoplossing en uitbreidingen.',
      cinemaMode: 'BIOSCOOPMODUS', cinemaExpand: 'THEATERWEERGAVE',
      processTag: 'HET 6-FASEN INSTALLATIETRAJECT', processLine1: 'Van de grond', processLine2: 'tot de verbinding.', processBody: 'Scroll door de installatie: bij elke stap verschijnt een nieuw deel van het netwerk.', diagramTag: 'INTERACTIEF INSTALLATIESCHEMA', diagramStage: 'HUIDIGE FASE',
      stepOne: 'Het terrein begrijpen.', stepOneBody: 'Het tracé komt eerst. Bereikbaarheid, beperkingen, infrastructuur en geschikte werkwijze.',
      stepTwo: 'Maak de weg vrij.', stepTwoBody: 'Leg geschikte buizen en beschermende infrastructuur aan voor het kabeltraject.',
      stepThree: 'De glasvezel installeren.', stepThreeBody: 'Breng de optische kabel aan volgens locatie en netwerkontwerp.',
      stepFour: 'Lassen en afmontage.', stepFourBody: 'Verbindingen realiseren, verbindingsdozen, ODF’s en patchcordverbindingen zorgvuldig afwerken.',
      stepFive: 'Testen en meten.', stepFiveBody: 'OTDR-traces, optisch verlies, foutlokalisatie en volledige documentatie.',
      stepSix: 'Verbinden en opleveren.', stepSixBody: 'Integratie in datacenter, telecomknooppunten of toegangsnetwerk — oplevering en ingebruikname.',
      sectorsTag: 'SECTOREN EN KLANTTYPEN', sectorsLine1: 'Van grootschalige projecten', sectorsLine2: 'tot gespecialiseerde installaties.', sectorsBody: 'RIFLOOP werkt voor operators, infrastructuurcontractors, datacenters, bedrijven en privéklanten.',
      sectorOne: 'Telecomoperatoren', sectorOneBody: 'FTTH/FTTB-uitrol, netwerkuitbreiding en onderhoud voor glasvezeloperatoren.',
      sectorTwo: 'Infrastructuurcontractors', sectorTwoBody: 'Gespecialiseerde technische onderaanneming voor ingenieursbureaus en infrastructuurcontractors.',
      sectorThree: 'Datacenters', sectorThreeBody: 'Hoogdicht glasvezelbekabeling, ODF-integratie en interne infrastructuur voor serverruimten.',
      sectorFour: 'Commercieel en industrieel', sectorFourBody: 'Zakelijke glasvezelinstallaties, gestructureerde bekabeling en netwerkconnectiviteit voor commerciële en industriële sites.',
      sectorFive: 'Privé', sectorFiveBody: 'Residentiële glasvezelaansluitingen, binneninstallaties en probleemoplossing voor privéklanten.',
      projectsTag: 'PROJECTBLAUWDRUK', projectsLine1: 'Van concept', projectsLine2: 'tot oplevering.', projectsBody: 'Voorbeelden van schaal en type projecten waarvoor RIFLOOP is uitgerust.',
      projectsNotice: 'DEZE VERMELDINGEN ZIJN VOORBEELDLAY-OUTS — GEEN KLANTREFERENCES',
      projOneTitle: 'Stedelijk FTTH-distributienetwerk', projTwoTitle: 'Hoogdichte datacentervlakken', projThreeTitle: 'Ondergrondse netwerkuitbreiding',
      contactLine1: 'Een netwerk', contactLine2: 'te bouwen?', contactBody: 'Plant u een FTTH-traject of zoekt u een installatiepartner? Vertel ons over uw project.', contactButton: 'Bespreek uw project',
      formTag: 'OFFERTE AANVRAGEN', formName: 'UW NAAM *', formCompany: 'BEDRIJF (OPTIONEEL)', formEmail: 'ZAKELIJK E-MAILADRES *', formPhone: 'TELEFOON (OPTIONEEL)', formService: 'PROJECTTYPE', formLocation: 'PROJECTLOCATIE', formMessage: 'PROJECTBESCHRIJVING *',
      optionGeneral: 'Kies een dienst', optionCivil: 'Grondwerken / sleufwerken', optionDuct: 'Buisnetwerken', optionBlowing: 'Kabelblazen', optionSplicing: 'Lassen / afmontage', optionTesting: 'Testen / meting', optionDatacenter: 'Datacentervlakken', optionTelecom: 'Telecomuitrol', optionBusiness: 'Zakelijke / privé-installatie', optionOther: 'Anders',
      formSubmit: 'OFFERTE AANVRAGEN', formNote: 'Opent uw e-mailprogramma. Er worden hier geen gegevens bewaard.',
      footerTag: 'De infrastructuur achter elke verbinding.', footerContact: 'Neem contact op', footerDisclosure: 'DE ACHTERGRONDBEELDEN ZIJN AI-CONCEPTEN. EXTERNE VIDEO’S ZIJN VAN HUN UITGEVERS, NIET VAN RIFLOOP-PROJECTEN.', backTop: 'NAAR BOVEN ↑',
      atlasTag: 'SECTOREN EN KLANTTYPEN', atlasLine1: 'Gebouwd voor operatoren,', atlasLine2: 'bedrijven en sites.', atlasIntro: 'RIFLOOP ondersteunt grootschalige telecomuitrol, civiele aannemers, datacenters, bedrijven en privé-installaties.', atlasConsoleTag: 'KLANTSECTOREN / NETWERKROUTE', atlasCurrent: 'ACTIEVE KLANTSECTOR', atlasHint: 'SCROLL OM DE KLANTSECTOREN TE BEKIJKEN', atlasStageOne: 'Telecomoperatoren.', atlasStageOneBody: 'FTTH/FTTB-uitrol, ondergrondse civiele infrastructuur, kabelblazen, fusielassen, OTDR-metingen en projectondersteuning.', atlasStageTwo: 'Infrastructuurcontractors.', atlasStageTwoBody: 'Gespecialiseerde veldteams en optische uitvoering naadloos geïntegreerd bij civiele aannemers en ingenieursbureaus.', atlasStageThree: 'Datacenters.', atlasStageThreeBody: 'Hoogdichte glasvezelbekabeling, ODF- en patchpaneelintegratie, rekbeheer, kruisverbindingen en capaciteitsuitbreiding.', atlasStageFour: 'Zakelijke en privéklanten.', atlasStageFourBody: 'Campusglasvezel, gebouwbackbones, dedicated privéverbindingen, afmontage en gerichte optische foutoplossing.', atlasEnd: 'Glasvezeluitvoering op maat voor operatoren, partners, datacenters en privésites.', atlasCta: 'Bespreek uw netwerkuitrol', fieldSwitchOne: 'GLEUF', fieldSwitchTwo: 'BLAZEN', fieldSwitchThree: 'LASSEN', fieldSwitchFour: 'BUITEN',
      fieldTag: 'ECHTE WERFVIDEO’S / DE PRAKTIJK', fieldLine1: 'Bekijk het werk.', fieldLine2: 'Voel de schaal.', fieldIntro: 'Van microtrenching tot de laatste las: ontdek echte installatietechnieken van onafhankelijke videomakers. Scroll om van video te wisselen.', fieldExplore: 'Bekijk de beelden', fieldPlayerTag: 'ECHTE INSTALLATIEBEELDEN', fieldFootageNote: 'EXTERNE VIDEO · ORIGINELE UITGEVER', fieldLoad: 'ECHTE VIDEO’S ACTIVEREN', fieldConsent: 'Laadt een video van YouTube of Vimeo. De aanbieder kan cookies gebruiken. Geluid is in de speler beschikbaar.', fieldSourceLabel: 'ONAFHANKELIJKE BRON', fieldOpenSource: 'BEKIJK OP ORIGINEEL PLATFORM', fieldScrollHint: 'SCROLL OM VIDEO’S TE WISSELEN', fieldNoProjects: 'VIDEO’S VAN DE UITGEVERS — GEEN RIFLOOP-PROJECTEN', fieldOneTag: 'BOUW HET TRACÉ', fieldOne: 'Een lijn onder de stad.', fieldOneBody: 'Microtrenching maakt een smal traject voor optische infrastructuur, met aandacht voor de straat en het herstel achteraf.', fieldTwoTag: 'BLAAS DE GLASVEZEL', fieldTwo: 'Meters precisiewerk.', fieldTwoBody: 'Kabelblazen combineert gecontroleerde mechanische toevoer met perslucht om de kabel door de voorbereide buis te begeleiden.', fieldThreeTag: 'MAAK DE VERBINDING', fieldThree: 'Licht ontmoet licht.', fieldThreeBody: 'Fusielassen vereist zorgvuldige vezelvoorbereiding, nauwkeurig uitlijnen, bescherming en ordelijk beheer van de lascassette.', fieldFourTag: 'WERK ZORGVULDIG', fieldFour: 'Elk detail telt.', fieldFourBody: 'Bekijk werkwijzen voor kabelblazen, trekken en bovengrondse aanleg, en leer schade tijdens installatie voorkomen.', fieldMoreTag: 'MEER / VAKVIDEO’S', fieldLibraryTitle: 'Bekijk de videobibliotheken.', fieldLibraryBody: 'Aanvullende demonstraties en werkdocumentatie van gespecialiseerde uitgevers. Dit zijn geen RIFLOOP-referentieprojecten.', fieldCardOne: 'Fusielassen en optische gereedschappen', fieldCardTwo: 'Installation en veldprojecten',
      filmTag: 'HET MENSELIJKE DETAIL', filmEyebrow: 'DE KUNST VAN PRECISIE', filmLine1: 'Elke vezel.', filmLine2: 'Elk detail.', filmBody: 'Achter elk optisch signaal staan beslissingen, vakkennis en nauwkeurig werk.',
      workTag: 'VAN DICHTBIJ', workLine1: 'Eén netwerk.', workLine2: 'Vele disciplines.', workBody: 'Een visuele blik op materialen, technieken en precisie achter het fysieke internet.', railOne: 'Netwerktrajecten', railTwo: 'Optische precisie', railThree: 'De laatste millimeter', railHint: 'SCROLL OM HET WERK TE BEKIJKEN',
      valuesTag: 'ONZE VISIE', valuesLine1: 'Zorgvuldig gebouwd.', valuesLine2: 'Voor de toekomst.', valuesBody: 'Goede uitrol begint bij de details: heldere voorbereiding, technische discipline en zorgvuldige afstemming.', valueOne: 'Terreingericht denken', valueOneBody: 'Beslissingen afgestemd op echte werkomstandigheden.', valueTwo: 'Technische precisie', valueTwoBody: 'Zorg voor elke las, vezelroute en meting.', valueThree: 'Heldere samenwerking', valueThreeBody: 'Duidelijke scope, transparante communicatie en een gestructureerde oplevering.',
      contactTag: 'KLAAR OM TE PRATEN', contactLine1: 'Een netwerk', contactLine2: 'te bouwen?', contactBody: 'Plant u een FTTH-traject of zoekt u een installatiepartner? Vertel ons over uw project.', contactButton: 'Bespreek uw project', formTag: 'PROJECTAANVRAAG', formName: 'UW NAAM *', formEmail: 'ZAKELIJK E-MAILADRES *', formService: 'WAT HEEFT U NODIG?', formMessage: 'PROJECTDETAILS *', optionGeneral: 'Kies een dienst', optionDuct: 'FTTH / buisinfrastructuur', optionBlowing: 'Microducts / kabelblazen', optionSplicing: 'Lassen / afmontage', optionTesting: 'Metingen / documentatie', formSubmit: 'E-MAIL VOORBEREIDEN', formNote: 'Opent uw e-mailprogramma. Er worden hier geen gegevens bewaard.', footerTag: 'De infrastructuur achter de verbinding.', footerContact: 'Neem contact op', footerDisclosure: 'DE ACHTERGRONDBEELDEN ZIJN AI-CONCEPTEN. EXTERNE VIDEO’S ZIJN VAN HUN UITGEVERS, NIET VAN RIFLOOP-PROJECTEN.', backTop: 'NAAR BOVEN ↑',
      installTag: 'VELDIMPLEMENTATIE SEQUENTIE', installTitle: 'Van sleuf tot verbinding', installSubtitle: 'Volg de volledige uitrol op het terrein, van tracé-opname tot geverifieerde optische oplevering.',
      installStage1: 'Opname & Planning', installStage2: 'Sleufwerken', installStage3: 'Buisinstallatie', installStage4: 'Aanvulling', installStage5: 'Vezelblazen', installStage6: 'Fusielassen', installStage7: 'Testen & Oplevering',
      installStage1Desc: 'Elk sterk netwerk begint vóór de eerste snede. Wij brengen nutsleidingen in kaart, plaatsen kamers en ontwerpen een storingsvrij straattracé.',
      installStage2Desc: 'Strakke lijnen door het wegdek. Precisie-microtrenching opent een smalle, gecontroleerde sleuf voor snelle aanleg en minimale hinder.',
      installStage3Desc: 'De ondergrondse snelweg van morgen. Kleurgecodeerde microducts worden op diepte gelegd als veilige route voor jarenlange optische capaciteit.',
      installStage4Desc: 'De straat hersteld, het tracé verzegeld. Gecontroleerde aanvulling en verdichting laten het wegdek naadloos achter, klaar voor vezelblazen.',
      installStage5Desc: 'Perslucht ontmoet optische precisie. Microkabels zweven spanningsvrij door kilometers buis zonder enige belasting op de glasvezel.',
      installStage6Desc: 'Glaskernen uitlijnen dunner dan een mensenhaar. Fusielassen op micronniveau en strak cassettebeheer zorgen voor minimale demping.',
      installStage7Desc: 'Geverifieerd licht van begin tot eind. Bidirectionele OTDR-metingen en vermogentesten bewijzen dat elke link klaar is voor live-gebruik.'
    }
  };

  let language = 'en';
  let activeStage = 1;
  const diagramCard = one('#diagramCard'), phaseName = one('#phaseName'), phaseCount = one('#phaseCount');
  const steps = all('.process-step');
  const bars = all('.stage-progress i');

  const atlasJourney = one('#atlasJourney'), atlasActivePath = one('#atlasActivePath'), atlasGlowPath = one('#atlasGlowPath');
  const atlasPulse = one('#atlasPulse'), atlasHalo = one('#atlasHalo'), atlasPhases = all('.atlas-chapter');
  const atlasStatus = one('#atlasPhaseName'), atlasMeter = one('#atlasMeter'), atlasCount = one('#atlasCount');
  const atlasNodeEls = all('.atlas-node');
  const atlasNames = {
    en: ['Telecom operators', 'Infrastructure contractors', 'Data centers', 'Commercial & private clients'],
    fr: ['Opérateurs télécom', 'Entrepreneurs infrastructure', 'Datacenters', 'Clients commerciaux & privés'],
    nl: ['Telecomoperatoren', 'Infrastructuurcontractors', 'Datacenters', 'Zakelijke & privéklanten']
  };
  const atlasLength = atlasActivePath ? atlasActivePath.getTotalLength() : 0;
  [atlasActivePath, atlasGlowPath].filter(Boolean).forEach(path => {
    path.style.strokeDasharray = String(atlasLength);
    path.style.strokeDashoffset = String(atlasLength);
  });
  let activeAtlas = -1;

  const filmSwitcher = all('[data-film-trigger]');
  const heroLabel = one('#heroVideoLabel'), filmLabel = one('#filmControlLabel');
  const labels = {
    en: { pause: 'PAUSE FILM', play: 'PLAY FILM', message: 'Your email app should open. If it does not, email contact@riform.be.' },
    fr: { pause: 'PAUSE', play: 'LECTURE', message: 'Votre messagerie devrait s’ouvrir. Sinon, écrivez à contact@riform.be.' },
    nl: { pause: 'PAUZEREN', play: 'AFSPELEN', message: 'Uw e-mailprogramma zou moeten openen. Mail anders contact@riform.be.' }
  };

  /* ═════════════════════════════════════════════════════════════════════════
     1. HIGH-TECH WEB AUDIO SYNTHESIZER (Pure JS, Private, Offline)
     ═════════════════════════════════════════════════════════════════════════ */
  let audioCtx = null;
  let audioEnabled = false;
  try {
    audioEnabled = localStorage.getItem('rifloop-sound-fx') === 'true';
  } catch (_) { }

  const soundToggle = one('#soundToggle');
  const soundLabel = one('#soundLabel');

  function initAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
  }

  function playTone(freq, type, duration, gainVal, slideFreq) {
    if (!audioEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if (slideFreq) {
        osc.frequency.exponentialRampToValueAtTime(slideFreq, audioCtx.currentTime + duration);
      }
      gain.gain.setValueAtTime(gainVal || 0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) { }
  }

  const audioFX = {
    click: () => playTone(1800, 'sine', 0.035, 0.035, 2400),
    switch: () => playTone(750, 'sine', 0.07, 0.04, 1350),
    milestone: () => {
      playTone(440, 'triangle', 0.14, 0.04, 660);
      setTimeout(() => playTone(880, 'sine', 0.12, 0.025), 40);
    },
    cinema: () => playTone(95, 'sine', 0.38, 0.08, 45)
  };

  function updateSoundUI() {
    if (soundToggle) {
      soundToggle.setAttribute('aria-pressed', String(audioEnabled));
      if (soundLabel) soundLabel.textContent = audioEnabled ? 'FX / ON' : 'FX / OFF';
    }
  }

  if (soundToggle) {
    updateSoundUI();
    soundToggle.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      if (audioEnabled) {
        initAudio();
        audioFX.click();
      }
      try { localStorage.setItem('rifloop-sound-fx', String(audioEnabled)); } catch (_) { }
      updateSoundUI();
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     2. CUSTOM RETICLE MAGNETIC CURSOR (Desktop only)
     ═════════════════════════════════════════════════════════════════════════ */
  const customCursor = one('#customCursor');
  if (customCursor && !isTouchDevice && !prefersReducedMotion) {
    const cursorDot = customCursor.querySelector('.cursor-dot');
    const cursorRing = customCursor.querySelector('.cursor-ring');
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isHovered = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    }, { passive: true });

    window.addEventListener('mousedown', () => cursorRing && cursorRing.classList.add('is-active'));
    window.addEventListener('mouseup', () => cursorRing && cursorRing.classList.remove('is-active'));

    function renderCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (cursorRing) {
        cursorRing.style.left = `${ringX.toFixed(1)}px`;
        cursorRing.style.top = `${ringY.toFixed(1)}px`;
      }
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    const interactiveTargets = 'a, button, select, input, .layer-pill, .field-switch, .service, .chapter-link, .stat-card, .rail-card, .atlas-node, .step-pills span, .nav-cta, .sector-card, .project-blueprint, .lifecycle-step';
    document.addEventListener('mouseover', (e) => {
      if (e.target && e.target.closest && e.target.closest(interactiveTargets)) {
        if (!isHovered) {
          isHovered = true;
          cursorRing && cursorRing.classList.add('is-hover');
        }
      } else if (isHovered) {
        isHovered = false;
        cursorRing && cursorRing.classList.remove('is-hover');
      }
    }, { passive: true });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     3. INTERACTIVE LIFECYCLE & SERVICE-TO-QUOTE SHORTCUTS
     ═════════════════════════════════════════════════════════════════════════ */
  const navLinks = all('#mainNav a[href^="#"]');
  const navSections = navLinks
    .map(a => ({ link: a, section: document.querySelector(a.getAttribute('href')) }))
    .filter(item => item.section);

  function updateActiveNav() {
    const marker = window.innerHeight * 0.35;
    let current = navSections[0];
    for (const item of navSections) {
      if (item.section.getBoundingClientRect().top <= marker) {
        current = item;
      }
    }
    navSections.forEach(item => {
      const isAct = item === current;
      item.link.classList.toggle('is-active', isAct);
      if (isAct) item.link.setAttribute('aria-current', 'page');
      else item.link.removeAttribute('aria-current');
    });
  }

  all('.lifecycle-step').forEach((card, idx) => {
    card.style.cursor = 'pointer';
    card.setAttribute('tabindex', '0');
    const jumpToStage = () => {
      const targetStep = steps[idx];
      if (!targetStep) return;
      audioFX.switch();
      updateStage(idx + 1);
      smoothScrollTo(targetStep, getStickyScrollOffset('.diagram-sticky', 730, 0.25));
    };
    card.addEventListener('click', jumpToStage);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jumpToStage();
      }
    });
  });

  const serviceOptionMap = [
    'Civil Works & Trenching',
    'Cable Blowing & Installation',
    'Fusion Splicing',
    'Testing & Measurement',
    'Data Center Infrastructure',
    'Telecom Project',
    'Business / Private Installation'
  ];

  all('#expertise .service').forEach((card, idx) => {
    const optVal = serviceOptionMap[idx];
    if (!optVal) return;
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target && e.target.closest('a, button')) return;
      const selectEl = one('#service');
      const contactEl = one('#contact');
      if (selectEl) {
        selectEl.value = optVal;
        selectEl.classList.add('is-highlighted');
        setTimeout(() => selectEl.classList.remove('is-highlighted'), 1200);
      }
      audioFX.switch();
      if (contactEl) smoothScrollTo(contactEl, -30);
    });
  });

  /* ═════════════════════════════════════════════════════════════════════════
     4. HERO SCROLL PARALLAX
     ═════════════════════════════════════════════════════════════════════════ */
  function initHeroVisualizer() {
    if (prefersReducedMotion) return;

    // GSAP scroll parallax — video zooms gently
    if (hasGSAP && hasScrollTrigger) {
      const heroSection = one('#top');
      const heroVideo = one('.hero-video');
      const heroCopy = one('#heroContent');

      if (heroVideo) {
        gsap.to(heroVideo, {
          scale: 1.08,
          y: '-6%',
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      }

      if (heroCopy) {
        gsap.to(heroCopy, {
          y: '-10%',
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: '70% top',
            scrub: 1
          }
        });
      }
    }
  }


  initHeroVisualizer();

  /* ═════════════════════════════════════════════════════════════════════════
     5. INTERACTIVE RAIL SHOWCASE: DRAG & MOMENTUM FLICK
     ═════════════════════════════════════════════════════════════════════════ */
  let isRailDragging = false;
  let railStartX = 0;
  let railTargetOffset = 0;
  let railVelocity = 0;
  let railLastX = 0;

  const trackEl = one('#railTrack');
  if (trackEl && !isTouchDevice) {
    trackEl.addEventListener('mousedown', (e) => {
      if (window.innerWidth <= 730) return;
      isRailDragging = true;
      trackEl.classList.add('is-dragging');
      railStartX = e.clientX;
      railLastX = e.clientX;
      railVelocity = 0;
      audioFX.click();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isRailDragging) return;
      const delta = e.clientX - railLastX;
      railVelocity = delta * 0.8;
      railLastX = e.clientX;
      railTargetOffset += delta;
      const maxDistance = Math.max(0, trackEl.scrollWidth - window.innerWidth + 120);
      railTargetOffset = Math.max(-maxDistance, Math.min(0, railTargetOffset));
      trackEl.style.transform = `translate3d(${railTargetOffset}px, 0, 0)`;
    });

    window.addEventListener('mouseup', () => {
      if (!isRailDragging) return;
      isRailDragging = false;
      trackEl.classList.remove('is-dragging');
      function coast() {
        if (Math.abs(railVelocity) > 0.3) {
          railVelocity *= 0.92;
          railTargetOffset += railVelocity;
          const maxDistance = Math.max(0, trackEl.scrollWidth - window.innerWidth + 120);
          railTargetOffset = Math.max(-maxDistance, Math.min(0, railTargetOffset));
          trackEl.style.transform = `translate3d(${railTargetOffset}px, 0, 0)`;
          requestAnimationFrame(coast);
        }
      }
      requestAnimationFrame(coast);
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     MAGNETIC BUTTON ATTRACTION
     ═════════════════════════════════════════════════════════════════════════ */
  const magneticEls = all('.nav-cta, .pill-link, .hero-cta-secondary, .cinema-btn, .video-toggle, .sound-toggle, .line-link');
  if (!isTouchDevice && !prefersReducedMotion) {
    magneticEls.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const dx = (e.clientX - btnCenterX) * 0.28;
        const dy = (e.clientY - btnCenterY) * 0.28;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     6. CINEMA MODE MODAL CONTROLLER
     ═════════════════════════════════════════════════════════════════════════ */
  const cinemaModal = one('#cinemaModal');
  const cinemaVideo = one('#cinemaVideo');
  const cinemaEmbedWrap = one('#cinemaEmbedWrap');
  const cinemaBackdrop = one('#cinemaBackdrop');
  const cinemaClose = one('#cinemaClose');
  const cinemaPlayBtn = one('#cinemaPlayBtn');
  const cinemaPlayLabel = one('#cinemaPlayLabel');
  const cinemaProgressWrap = one('#cinemaProgressWrap');
  const cinemaProgressBar = one('#cinemaProgressBar');
  const cinemaTime = one('#cinemaTime');
  const cinemaAudioBtn = one('#cinemaAudioBtn');
  const cinemaTitle = one('#cinemaTitle');

  const heroCinemaBtn = one('#heroCinemaBtn');
  const fieldCinemaBtn = one('#fieldCinemaBtn');
  const filmCinemaBtn = one('#filmCinemaBtn');

  function openCinema(sourceType, titleText, srcOrIndex) {
    if (!cinemaModal) return;
    cinemaModal.hidden = false;
    document.body.style.overflow = 'hidden';
    audioFX.cinema();

    if (cinemaTitle) cinemaTitle.textContent = titleText || 'RIFLOOP CINEMATIC DISPLAY';

    if (sourceType === 'local-video') {
      cinemaEmbedWrap.classList.remove('is-active');
      cinemaEmbedWrap.replaceChildren();
      cinemaVideo.style.display = 'block';
      cinemaVideo.src = srcOrIndex;
      cinemaVideo.muted = false;
      cinemaVideo.play().catch(() => {
        cinemaVideo.muted = true;
        cinemaVideo.play().catch(() => { });
      });
      if (cinemaAudioBtn) cinemaAudioBtn.textContent = cinemaVideo.muted ? 'UNMUTE' : 'MUTE';
    } else if (sourceType === 'embed') {
      cinemaVideo.pause();
      cinemaVideo.style.display = 'none';
      cinemaEmbedWrap.classList.add('is-active');
      cinemaEmbedWrap.replaceChildren();
      const film = fieldFilms[srcOrIndex] || fieldFilms[0];
      const iframe = document.createElement('iframe');
      iframe.src = embedURL(film);
      iframe.title = film.title;
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      cinemaEmbedWrap.appendChild(iframe);
    }
  }

  function closeCinema() {
    if (!cinemaModal) return;
    cinemaModal.hidden = true;
    document.body.style.overflow = '';
    cinemaVideo.pause();
    cinemaVideo.src = '';
    cinemaEmbedWrap.replaceChildren();
    cinemaEmbedWrap.classList.remove('is-active');
    audioFX.click();
  }

  if (cinemaClose) cinemaClose.addEventListener('click', closeCinema);
  if (cinemaBackdrop) cinemaBackdrop.addEventListener('click', closeCinema);

  if (heroCinemaBtn) {
    heroCinemaBtn.addEventListener('click', () => {
      openCinema('local-video', 'HERO CONCEPT FILM · GROUNDWORK & DEPLOYMENT', 'media/scroll-hero-video.mp4');
    });
  }
  if (filmCinemaBtn) {
    filmCinemaBtn.addEventListener('click', () => {
      openCinema('local-video', 'PRECISION CONCEPT FILM · OPTICAL SPLICING', 'media/precision-film.mp4');
    });
  }
  if (fieldCinemaBtn) {
    fieldCinemaBtn.addEventListener('click', () => {
      openCinema('embed', `FIELD FOOTAGE · ${fieldFilms[activeFilm]?.title || 'DEMONSTRATION'}`, Math.max(0, activeFilm));
    });
  }

  // Cinema video playback controls
  if (cinemaVideo) {
    cinemaVideo.addEventListener('timeupdate', () => {
      if (!cinemaVideo.duration) return;
      const pct = (cinemaVideo.currentTime / cinemaVideo.duration) * 100;
      if (cinemaProgressBar) cinemaProgressBar.style.width = `${pct.toFixed(1)}%`;

      const curM = Math.floor(cinemaVideo.currentTime / 60);
      const curS = Math.floor(cinemaVideo.currentTime % 60);
      const durM = Math.floor(cinemaVideo.duration / 60);
      const durS = Math.floor(cinemaVideo.duration % 60);
      if (cinemaTime) {
        cinemaTime.textContent = `${String(curM).padStart(2, '0')}:${String(curS).padStart(2, '0')} / ${String(durM).padStart(2, '0')}:${String(durS).padStart(2, '0')}`;
      }
    });

    cinemaVideo.addEventListener('play', () => {
      if (cinemaPlayLabel) cinemaPlayLabel.textContent = 'PAUSE';
      const icon = cinemaPlayBtn ? cinemaPlayBtn.querySelector('.icon') : null;
      if (icon) icon.textContent = 'Ⅱ';
    });
    cinemaVideo.addEventListener('pause', () => {
      if (cinemaPlayLabel) cinemaPlayLabel.textContent = 'PLAY';
      const icon = cinemaPlayBtn ? cinemaPlayBtn.querySelector('.icon') : null;
      if (icon) icon.textContent = '▶';
    });

    if (cinemaPlayBtn) {
      cinemaPlayBtn.addEventListener('click', () => {
        if (cinemaVideo.paused) cinemaVideo.play().catch(() => { });
        else cinemaVideo.pause();
        audioFX.click();
      });
    }

    if (cinemaAudioBtn) {
      cinemaAudioBtn.addEventListener('click', () => {
        cinemaVideo.muted = !cinemaVideo.muted;
        cinemaAudioBtn.textContent = cinemaVideo.muted ? 'UNMUTE' : 'MUTE';
        audioFX.click();
      });
    }

    if (cinemaProgressWrap) {
      cinemaProgressWrap.addEventListener('click', (e) => {
        if (!cinemaVideo.duration) return;
        const rect = cinemaProgressWrap.getBoundingClientRect();
        const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        cinemaVideo.currentTime = pos * cinemaVideo.duration;
      });
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (cinemaModal && !cinemaModal.hidden) closeCinema();
      else closeMenu();
    } else if (e.key === ' ' && cinemaModal && !cinemaModal.hidden) {
      if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (cinemaVideo.style.display !== 'none') {
          if (cinemaVideo.paused) cinemaVideo.play().catch(() => { });
          else cinemaVideo.pause();
        }
      }
    }
  });

  /* ═════════════════════════════════════════════════════════════════════════
     7. CHAPTER TRACKER (active section highlighting)
     ═════════════════════════════════════════════════════════════════════════ */
  const chapterMap = [
    { id: 'top', label: '01 / HOME' },
    { id: 'installationFilm', label: '02 / INSTALLATION' },
    { id: 'about', label: '03 / ABOUT' },
    { id: 'expertise', label: '04 / SERVICES' },
    { id: 'method', label: '05 / JOURNEY' },
    { id: 'network', label: '06 / SECTORS' },
    { id: 'projects', label: '07 / PROJECTS' },
    { id: 'contact', label: '08 / CONTACT' }
  ];

  function updateTelemetryHUD(scrollPct) {
    // no-op: HUD removed; function kept so renderScroll() calls don't break
  }

  /* ═════════════════════════════════════════════════════════════════════════
     8. STAGE, TRANSLATION & MENU MANAGEMENT
     ═════════════════════════════════════════════════════════════════════════ */
  
  function getStickyScrollOffset(stickySelector, mobileBreakpoint, desktopRatio) {
    if (window.innerWidth <= mobileBreakpoint) {
      const stickyEl = one(stickySelector);
      const stickyH = stickyEl ? stickyEl.offsetHeight : 0;
      return -(stickyH + 80);
    }
    return -Math.round(window.innerHeight * desktopRatio);
  }

  // Schematic stage quicknav buttons
  const stageDotBtns = all('.stage-dot-btn');
  stageDotBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const stage = Number(btn.dataset.jumpStage);
      audioFX.switch();
      updateStage(stage);
      const targetStep = steps[stage - 1];
      if (targetStep) {
        smoothScrollTo(targetStep, getStickyScrollOffset('.diagram-sticky', 730, 0.25));
      }
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + stageDotBtns.length) % stageDotBtns.length;
        stageDotBtns[nextIdx].focus();
        stageDotBtns[nextIdx].click();
      }
    });
  });

  // Atlas chapter click to scroll
  atlasPhases.forEach((scene) => {
    scene.addEventListener('click', () => {
      audioFX.switch();
      smoothScrollTo(scene, getStickyScrollOffset('.atlas-sticky', 800, 0.25));
    });
  });

  function updateStage(stage) {
    activeStage = stage;
    if (!diagramCard) return;
    diagramCard.dataset.stage = String(stage);
    if (phaseName) phaseName.textContent = phases[language][stage - 1] || phases.en[stage - 1];
    if (phaseCount) phaseCount.textContent = `0${stage} / 06`;
    steps.forEach(el => el.classList.toggle('active', Number(el.dataset.stage) === stage));
    bars.forEach((el, i) => el.classList.toggle('on', i < stage));
    all('.stage-dot-btn').forEach(btn => {
      const isAct = Number(btn.dataset.jumpStage) === stage;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
  }

  let splitInstances = [];

  function initSplitHeadings() {
    if (!hasGSAP || !hasScrollTrigger || prefersReducedMotion) return;
    // Simple fade-up on headings — no word splitting for cleaner experience
    all('.huge-heading, .contact-title, .film-title, .process-intro, .atlas-intro, .field-intro').forEach(el => {
      gsap.fromTo(el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      );
    });
  }

  function translate(lang) {
    language = lang === 'fr' || lang === 'nl' ? lang : 'en';
    const dict = translations[language] || {};
    originalContent.forEach((original, element) => {
      const key = element.dataset.t;
      element.textContent = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : original;
    });
    document.documentElement.lang = language;
    localeSelect.value = language;
    document.title = ({
      en: 'RIFLOOP — Fiber Optic Infrastructure | Belgium',
      fr: 'RIFLOOP — Installation fibre optique | Belgique',
      nl: 'RIFLOOP — Glasvezelinfrastructuur | België'
    })[language];
    one('#message').placeholder = ({
      en: 'Scope, duct/cable requirements, timeline...',
      fr: 'Périmètre, besoins gaines/câbles, planning...',
      nl: 'Omvang, buis-/kabelvereisten, planning...'
    })[language];
    const companyInput = one('#company');
    if (companyInput) {
      companyInput.placeholder = ({
        en: 'Company SRL',
        fr: 'Entreprise SRL',
        nl: 'Bedrijf BV'
      })[language];
    }
    const locationInput = one('#location');
    if (locationInput) {
      locationInput.placeholder = ({
        en: 'Brussels, Antwerp, Wallonia...',
        fr: 'Bruxelles, Anvers, Wallonie...',
        nl: 'Brussel, Antwerpen, Wallonië...'
      })[language];
    }
    updateStage(activeStage);
    if (typeof syncStoryLabels === 'function') syncStoryLabels();
    if (typeof syncInstallStageUI === 'function') syncInstallStageUI();
    if (atlasStatus) atlasStatus.textContent = atlasNames[language][Math.max(0, activeAtlas)];
    updateVideoButtons();
    if (gsapReady) initSplitHeadings();
    try { localStorage.setItem('rifloop-premium-language', language); } catch (_) { }
  }

  let gsapReady = false;

  let savedLang = 'en';
  try { savedLang = localStorage.getItem('rifloop-premium-language') || 'en'; } catch (_) { }
  localeSelect.addEventListener('change', () => {
    translate(localeSelect.value);
    audioFX.switch();
  });
  one('#year').textContent = new Date().getFullYear();

  function closeMenu() {
    header.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
  menuToggle.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    audioFX.click();
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ═════════════════════════════════════════════════════════════════════════
     9. VIDEO MANAGEMENT
     ═════════════════════════════════════════════════════════════════════════ */
  const heroScrollTrack = one('#heroScrollTrack');
  const heroScrollVideo = one('#heroVideo') || one('#heroScrollVideo') || one('.hero-video');
  const heroIntroLayer = one('#heroIntroLayer');
  const heroStageLayer = one('#heroStageLayer');
  const heroStageCount = one('#heroStageCount');
  const heroCardNum = one('#heroCardNum');
  const heroCardStatus = one('#heroCardStatus');
  const heroCardTitle = one('#heroCardTitle');
  const heroCardDesc = one('#heroCardDesc');
  const heroStagePills = all('.hero-stage-pill');
  const heroProgressBar = one('#heroProgressBar');
  const heroScrollNudge = one('#heroScrollNudge');

  // Exact timestamp cuts in scroll-hero-video.mp4 (total 5.04s)
  const stageTimestamps = [
    { start: 0.00, end: 1.05 }, // 01 Trenching & groundwork
    { start: 1.05, end: 2.25 }, // 02 Microducts & cable blowing
    { start: 2.25, end: 3.45 }, // 03 Precision optical fusion splicing
    { start: 3.45, end: 4.30 }, // 04 OTDR trace testing & measurement
    { start: 4.30, end: 5.04 }  // 05 Final network link & connectivity online
  ];

  const heroStages = {
    en: [
      { num: '01 / 05 · GROUNDWORK', title: 'Trenching', desc: 'Precision excavation, micro-trenching, chambers & route preparation.', status: 'DEPLOYING ●' },
      { num: '02 / 05 · DUCTS & BLOWING', title: 'Cable Blowing', desc: 'Air-assisted high-speed optical microcable installation through protected ducts.', status: 'DEPLOYING ●' },
      { num: '03 / 05 · OPTICAL PRECISION', title: 'Fusion Splicing', desc: 'Precision core-alignment fusion splicing & closure tray management.', status: 'DEPLOYING ●' },
      { num: '04 / 05 · VERIFICATION', title: 'OTDR Testing', desc: 'Bidirectional OTDR trace verification, optical loss & certified technical reporting.', status: 'DEPLOYING ●' },
      { num: '05 / 05 · ONLINE', title: 'Network Connected', desc: 'Live optical link, patch panel integration & high-speed network connectivity online.', status: 'ONLINE ●' }
    ],
    fr: [
      { num: '01 / 05 · TERRASSEMENT', title: 'Tranchées', desc: 'Terrassement, micro-tranchées, chambres souterraines et préparation du tracé.', status: 'DÉPLOIEMENT ●' },
      { num: '02 / 05 · GAINES & SOUFFLAGE', title: 'Soufflage de câble', desc: 'Soufflage assisté par air de microcâbles optiques dans des gaines protégées.', status: 'DÉPLOIEMENT ●' },
      { num: '03 / 05 · PRÉCISION OPTIQUE', title: 'Soudure optique', desc: 'Soudure par fusion haute précision et gestion ordonnée des cassettes.', status: 'DÉPLOIEMENT ●' },
      { num: '04 / 05 · VÉRIFICATION', title: 'Tests OTDR', desc: 'Traces OTDR bidirectionnelles, mesure de perte optique et certification.', status: 'DÉPLOIEMENT ●' },
      { num: '05 / 05 · EN LIGNE', title: 'Réseau Connecté', desc: 'Liaison optique active, intégration en baie et signal haute vitesse en ligne.', status: 'EN LIGNE ●' }
    ],
    nl: [
      { num: '01 / 05 · GRONDWERK', title: 'Sleufwerken', desc: 'Graafwerken, microtrenching, kamers en tracévoorbereiding.', status: 'AANLEG ●' },
      { num: '02 / 05 · BUIZEN & BLAZEN', title: 'Kabelblazen', desc: 'Luchtondersteund blazen van optische microkabels door buizen.', status: 'AANLEG ●' },
      { num: '03 / 05 · VEZELPRECISIE', title: 'Fusielassen', desc: 'Precisie-fusielassen en ordelijk beheer van de lascassettes.', status: 'AANLEG ●' },
      { num: '04 / 05 · METINGEN', title: 'OTDR-meting', desc: 'Bidirectionele OTDR-meting, optisch verlies en gecertificeerd rapport.', status: 'AANLEG ●' },
      { num: '05 / 05 · ONLINE', title: 'Netwerk Verbonden', desc: 'Actieve optische verbinding, patchpanelen en netwerk online.', status: 'ONLINE ●' }
    ]
  };

  let activeHeroStage = 0;
  let heroVideoDuration = 5.04;

  const installScrollTrack = one('#installScrollTrack');
  const installHeader = one('#installHeader');
  const installStageCard = one('#installStageCard');
  const installVideo = one('#installationVideo');
  const installStageCount = one('#installStageCount');
  const installStageKicker = one('#installStageKicker');
  const installStageName = one('#installStageName');
  const installStageDesc = one('#installStageDesc');
  const installStageSpecs = one('#installStageSpecs');
  const installTimeReadout = one('#installTimeReadout');
  const installProgressBar = one('#installProgressBar');
  const installStagePills = all('.install-stage-pill');

  // 7 storytelling stages aligned to exact scene cuts in rifloop-installation.mp4 (30.16s)
  const installStages = [
    { start: 0.00, end: 2.40, pos: 'left', kicker: 'STAGE 01 · ENGINEERING', specs: 'UTILITY SCAN · ROUTE MAPPING · SITE SAFETY', labelKey: 'installStage1', descKey: 'installStage1Desc', fallback: 'Survey & Planning', fallbackDesc: 'Every great network starts before the first cut. We map underground utilities, position access chambers, and engineer a disruption-free street route.' },
    { start: 2.40, end: 4.56, pos: 'left', kicker: 'STAGE 02 · CIVIL WORKS', specs: 'MICRO-TRENCHING · DEPTH CONTROL · CLEAN CUT', labelKey: 'installStage2', descKey: 'installStage2Desc', fallback: 'Trenching', fallbackDesc: 'Clean lines through the urban surface. Precision micro-trenching opens a narrow, controlled corridor engineered for rapid installation and minimal street impact.' },
    { start: 4.56, end: 9.44, pos: 'left', kicker: 'STAGE 03 · PATHWAYS', specs: 'COLOR-CODED DUCTS · SUBSURFACE HIGHWAY', labelKey: 'installStage3', descKey: 'installStage3Desc', fallback: 'Duct Installation', fallbackDesc: 'Building the permanent underground highway. Color-coded microducts are laid at depth, creating a protected, future-ready pathway for decades of optical capacity.' },
    { start: 9.44, end: 14.16, pos: 'right', kicker: 'STAGE 04 · REINSTATEMENT', specs: 'COMPACTION · REINSTATEMENT · CHAMBER READY', labelKey: 'installStage4', descKey: 'installStage4Desc', fallback: 'Backfilling', fallbackDesc: 'Restoring the street, sealing the route. Engineered backfilling, compaction, and surface reinstatement leave the corridor seamless—with chambers primed for fiber.' },
    { start: 14.16, end: 18.40, pos: 'right', kicker: 'STAGE 05 · DEPLOYMENT', specs: 'AIR-ASSISTED · ZERO TENSION · MICROCABLE', labelKey: 'installStage5', descKey: 'installStage5Desc', fallback: 'Fiber Blowing', fallbackDesc: 'High-velocity air meets optical precision. Compressed air floats fragile microcables effortlessly through kilometers of duct—zero tension, zero fiber stress.' },
    { start: 18.40, end: 22.00, pos: 'left', kicker: 'STAGE 06 · PRECISION', specs: 'CORE ALIGNMENT · ARC FUSION · ODF TRAYS', labelKey: 'installStage6', descKey: 'installStage6Desc', fallback: 'Splicing', fallbackDesc: 'Aligning glass cores thinner than a human hair. Micron-level arc fusion splicing and disciplined cassette routing lock in ultra-low attenuation.' },
    { start: 22.00, end: 30.16, pos: 'left', kicker: 'STAGE 07 · CERTIFICATION', specs: '1550 NM OTDR · LOSS CERTIFIED · LIVE HANDOVER', labelKey: 'installStage7', descKey: 'installStage7Desc', fallback: 'Testing & Delivery', fallbackDesc: 'Verified light from end to end. Bidirectional OTDR trace certification and optical power testing prove every link meets carrier-grade standards—ready to go live.' }
  ];

  let installMetadataReady = false;
  let installDuration = 30.16;
  let activeInstallStage = 0;
  let pendingInstallTime = null;
  let installRafId = null;

  const heroVideo = one('#heroVideo') || one('#heroScrollVideo') || one('.hero-video'), precisionVideo = one('#precisionVideo');
  const heroToggle = one('#heroVideoToggle'), filmToggle = one('#filmToggle');
  translate(savedLang);

  function updateVideoButtons() {
    [{ video: heroVideo, button: heroToggle, label: heroLabel },
    { video: precisionVideo, button: filmToggle, label: filmLabel }].forEach(({ video, button, label }) => {
      if (!button || !video) return;
      const isPaused = video.paused;
      if (label) label.textContent = labels[language][isPaused ? 'play' : 'pause'];
      button.setAttribute('aria-pressed', String(isPaused));
      button.setAttribute('aria-label', (isPaused ? 'Play' : 'Pause') + ' video');
      const symbol = button.querySelector('.icon-pause, .film-control-icon');
      if (symbol) symbol.textContent = isPaused ? '▶' : 'Ⅱ';
    });
  }

  function toggleVideo(video) {
    const willPlay = video.paused;
    video.dataset.userPaused = willPlay ? '' : 'true';
    if (willPlay) video.play().catch(() => { });
    else video.pause();
    audioFX.click();
    setTimeout(updateVideoButtons, 60);
  }

  heroToggle.addEventListener('click', () => toggleVideo(heroVideo));
  filmToggle.addEventListener('click', () => toggleVideo(precisionVideo));
  [heroVideo, precisionVideo].filter(Boolean).forEach(v => {
    v.addEventListener('playing', updateVideoButtons);
    v.addEventListener('pause', updateVideoButtons);
  });

  if (prefersReducedMotion) {
    if (heroVideo) heroVideo.pause();
    precisionVideo.pause();
  } else {
    if (heroVideo) heroVideo.play().catch(() => { });
    const filmLoader = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) {
        const source = precisionVideo.querySelector('source');
        if (source && !source.src) {
          source.src = source.dataset.src;
          precisionVideo.load();
          precisionVideo.play().catch(() => { });
        }
        filmLoader.unobserve(e.target);
      }
    }), { rootMargin: '350px 0px' });
    filmLoader.observe(precisionVideo);
  }
  updateVideoButtons();

  const reveals = all('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('in'));
  } else if (!hasScrollTrigger) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(el => revealObserver.observe(el));
  }

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const visibleVideos = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.target === precisionVideo && !precisionVideo.querySelector('source').src) return;
      if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
      if (entry.isIntersecting && !entry.target.dataset.userPaused) entry.target.play().catch(() => { });
    }), { threshold: 0.02 });
    if (heroVideo) visibleVideos.observe(heroVideo);
    if (precisionVideo) visibleVideos.observe(precisionVideo);
  }

  /* ═════════════════════════════════════════════════════════════════════════
     10. FIELD CINEMA & DEMONSTRATION EMBEDS
     ═════════════════════════════════════════════════════════════════════════ */
  const fieldFilms = [
    { provider: 'youtube', id: '-rIoGDUxWYw', source: 'https://www.youtube.com/watch?v=-rIoGDUxWYw', publisher: 'Crown Castle', poster: 'assets/deployment.jpg', title: 'Microtrenching — Crown Castle' },
    { provider: 'youtube', id: 'eSUadrU3sug', source: 'https://www.youtube.com/watch?v=eSUadrU3sug', publisher: 'Fiber Optic Cable Blowing / YouTube', poster: 'assets/field-team.jpg', title: 'Fiber optic cable blowing demonstration' },
    { provider: 'youtube', id: 'Y9HFzgY3VvE', source: 'https://www.youtube.com/watch?v=Y9HFzgY3VvE', publisher: 'OpticArtisan', poster: 'assets/splicing.jpg', title: 'Fiber optic fusion splicing — OpticArtisan' },
    { provider: 'vimeo', id: '328526931', source: 'https://vimeo.com/328526931', publisher: 'Lightera', poster: 'assets/fiber-macro.jpg', title: 'OSP Fiber Optic Cable Correct Installation Practices — Lightera' }
  ];
  const fieldShell = one('#fieldPlayerShell'), fieldPoster = one('#fieldPoster'), fieldEmbed = one('#fieldEmbed');
  const fieldScenes = all('.field-chapter');
  const fieldSourceLink = one('#fieldSourceLink'), fieldPublisher = one('#fieldPublisher');
  const fieldCounter = one('#fieldCounter'), fieldProgress = one('#fieldProgress');
  let activeFilm = -1, videosEnabled = false;

  function embedURL(film) {
    if (film.provider === 'vimeo') return `https://player.vimeo.com/video/${film.id}?autoplay=${prefersReducedMotion ? 0 : 1}&muted=1&autopause=0&title=1&byline=1`;
    return `https://www.youtube-nocookie.com/embed/${film.id}?autoplay=${prefersReducedMotion ? 0 : 1}&mute=1&playsinline=1&rel=0`;
  }

  function loadExternalFilm() {
    const film = fieldFilms[activeFilm];
    fieldEmbed.replaceChildren();
    const iframe = document.createElement('iframe');
    iframe.src = embedURL(film);
    iframe.title = film.title;
    iframe.loading = 'eager';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    fieldEmbed.appendChild(iframe);
    fieldShell.classList.add('is-loaded');
  }

  function setFieldFilm(next) {
    if (next === activeFilm || next < 0 || next >= fieldFilms.length) return;
    activeFilm = next;
    const film = fieldFilms[next];
    fieldPoster.src = film.poster;
    fieldSourceLink.href = film.source;
    fieldSourceLink.setAttribute('aria-label', `Open original video by ${film.publisher}`);
    fieldPublisher.textContent = film.publisher;
    fieldCounter.textContent = `0${next + 1} — 04`;
    fieldProgress.style.width = `${(next + 1) / fieldFilms.length * 100}%`;
    fieldScenes.forEach((scene, i) => scene.classList.toggle('active', i === next));
    filmSwitcher.forEach((button, i) => {
      const selected = i === next;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (videosEnabled) loadExternalFilm();
  }

  const fieldLoadBtn = one('#fieldLoadButton');
  const fieldJourneyEl = one('#fieldJourney');
  if (fieldLoadBtn && fieldShell && fieldEmbed && fieldJourneyEl) {
    fieldLoadBtn.addEventListener('click', () => {
      videosEnabled = true;
      audioFX.click();
      if (activeFilm < 0) setFieldFilm(0);
      else loadExternalFilm();
    });
    setFieldFilm(0);

    filmSwitcher.forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.filmTrigger);
      setFieldFilm(index);
      audioFX.switch();
      smoothScrollTo(fieldScenes[index], -Math.round(window.innerHeight * 0.25));
    }));

    if ('IntersectionObserver' in window) {
      const viewObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting && videosEnabled && fieldEmbed.firstElementChild) {
          fieldEmbed.replaceChildren();
          fieldShell.classList.remove('is-loaded');
        }
        if (entry.isIntersecting && videosEnabled && !fieldEmbed.firstElementChild) loadExternalFilm();
      }), { rootMargin: '50px 0px' });
      viewObserver.observe(fieldJourneyEl);
    }
  }

  function updateFieldFromScroll() {
    if (!fieldJourneyEl || !fieldScenes.length) return;
    const target = window.innerHeight * (window.innerWidth <= 800 ? 0.75 : 0.5);
    let best = Infinity, index = 0;
    fieldScenes.forEach((scene, i) => {
      const r = scene.getBoundingClientRect();
      const diff = Math.abs(r.top + r.height * 0.5 - target);
      if (diff < best) { best = diff; index = i; }
    });
    const bounds = fieldJourneyEl.getBoundingClientRect();
    if (bounds.bottom > 0 && bounds.top < window.innerHeight) setFieldFilm(index);
  }

  /* ═════════════════════════════════════════════════════════════════════════
     11. NETWORK ATLAS
     ═════════════════════════════════════════════════════════════════════════ */
  function updateAtlas() {
    if (!atlasJourney || !atlasActivePath) return;
    const bounds = atlasJourney.getBoundingClientRect();
    const total = Math.max(1, bounds.height - window.innerHeight);
    const progress = Math.max(0, Math.min(1, (-bounds.top + window.innerHeight * 0.20) / total));
    const drawn = atlasLength * (0.015 + progress * 0.985);
    const maskPath = one('#atlasMaskPath');
    [atlasActivePath, atlasGlowPath, maskPath].filter(Boolean).forEach(path => {
      path.style.strokeDasharray = String(atlasLength);
      path.style.strokeDashoffset = String(atlasLength - drawn);
    });
    const at = atlasActivePath.getPointAtLength(Math.min(atlasLength, drawn));
    atlasPulse.setAttribute('cx', at.x.toFixed(2));
    atlasPulse.setAttribute('cy', at.y.toFixed(2));
    atlasHalo.setAttribute('cx', at.x.toFixed(2));
    atlasHalo.setAttribute('cy', at.y.toFixed(2));
    atlasMeter.style.width = `${Math.round(progress * 100)}%`;

    const focus = window.innerHeight * (window.innerWidth <= 800 ? 0.78 : 0.53);
    let best = Infinity, next = 0;
    atlasPhases.forEach((scene, i) => {
      const box = scene.getBoundingClientRect();
      const d = Math.abs(box.top + box.height * 0.5 - focus);
      if (d < best) { best = d; next = i; }
    });
    if (next !== activeAtlas) {
      activeAtlas = next;
      atlasPhases.forEach((scene, i) => scene.classList.toggle('is-active', i === next));
      atlasNodeEls.forEach((node, i) => {
        node.classList.toggle('is-live', i === next);
        node.classList.toggle('is-reached', i < next);
      });
      atlasStatus.textContent = atlasNames[language][next];
      atlasCount.textContent = `0${next + 1} / 04`;
    }
    const linkStatus = one('#atlasLinkStatus');
    if (linkStatus) {
      const isComplete = progress >= 0.90 || activeAtlas === 3;
      linkStatus.classList.toggle('is-complete', isComplete);
      linkStatus.classList.toggle('is-tracing', !isComplete);
      linkStatus.textContent = isComplete ? 'LINK ACTIVE ●' : `TRACING · 0${activeAtlas + 1}/04`;
    }
  }

  const chapterLinks = all('.chapter-link');
  let chapterObserver;
  if ('IntersectionObserver' in window && window.innerWidth >= 1160) {
    chapterObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const current = visible[0].target.id;
      chapterLinks.forEach(a => {
        const selected = a.dataset.section === current;
        a.classList.toggle('is-current', selected);
        if (selected) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-22% 0px -48% 0px', threshold: [0, 0.05, 0.15, 0.3, 0.6] });

    chapterLinks.forEach(a => {
      const target = document.getElementById(a.dataset.section);
      if (target) chapterObserver.observe(target);
    });
  }

  // Interactive Stage and Node Scrubbing
  bars.forEach((bar, idx) => {
    bar.style.cursor = 'pointer';
    bar.setAttribute('title', `Jump to stage 0${idx + 1}`);
    bar.addEventListener('click', () => {
      audioFX.switch();
      smoothScrollTo(steps[idx], getStickyScrollOffset('.diagram-sticky', 730, 0.25));
    });
  });

  steps.forEach(step => {
    step.style.cursor = 'pointer';
    step.addEventListener('click', () => {
      audioFX.switch();
      updateStage(Number(step.dataset.stage));
      smoothScrollTo(step, getStickyScrollOffset('.diagram-sticky', 730, 0.25));
    });
  });

  atlasNodeEls.forEach((node, idx) => {
    node.style.cursor = 'pointer';
    node.addEventListener('click', () => {
      audioFX.switch();
      smoothScrollTo(atlasPhases[idx], getStickyScrollOffset('.atlas-sticky', 800, 0.25));
    });
  });

  // Chapter Link Hover Character Scramble
  if (!isTouchDevice) {
    const scrambleChars = '0123456789ABCDEF/·';
    chapterLinks.forEach(link => {
      const tip = link.querySelector('.chapter-tooltip');
      if (!tip) return;
      const original = tip.textContent;
      let scrambleTimer = null;
      link.addEventListener('mouseenter', () => {
        let iter = 0;
        clearInterval(scrambleTimer);
        scrambleTimer = setInterval(() => {
          tip.textContent = original.split('').map((char, index) => {
            if (index < iter || char === ' ' || char === '/') return original[index];
            return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
          }).join('');
          if (iter >= original.length) clearInterval(scrambleTimer);
          iter += 0.5;
        }, 25);
      });
      link.addEventListener('mouseleave', () => {
        clearInterval(scrambleTimer);
        tip.textContent = original;
      });
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     11b. SCROLL-DRIVEN HERO VIDEO CONTROLLER (5 PRECISE PARTS)
     01 Trenching → 02 Cable Blowing → 03 Splicing → 04 Testing → 05 Connected
     ═════════════════════════════════════════════════════════════════════════ */
  function syncHeroStageLabels(animate = false) {
    const list = heroStages[language] || heroStages.en;
    const stage = list[activeHeroStage] || list[0];
    if (heroStageCount) heroStageCount.textContent = '0' + (activeHeroStage + 1) + ' / 05';
    if (heroCardNum) heroCardNum.textContent = stage.num;
    if (heroCardTitle) heroCardTitle.textContent = stage.title;
    if (heroCardDesc) heroCardDesc.textContent = stage.desc;
    if (heroCardStatus) {
      heroCardStatus.textContent = stage.status;
      heroCardStatus.classList.toggle('is-online', activeHeroStage === 4);
    }
    heroStagePills.forEach((pill, i) => {
      const isAct = i === activeHeroStage;
      pill.classList.toggle('is-active', isAct);
      pill.setAttribute('aria-selected', String(isAct));
    });
  }

  function syncStoryLabels() {
    syncHeroStageLabels();
  }

  if (heroScrollVideo) {
    heroScrollVideo.muted = true;
    heroScrollVideo.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(heroScrollVideo.duration) && heroScrollVideo.duration > 0) {
        heroVideoDuration = heroScrollVideo.duration;
      }
      updateScrollStory();
    });
  }

  function updateScrollStory() {
    if (!heroScrollTrack) return;
    if (prefersReducedMotion) return;

    const rect = heroScrollTrack.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const pct = clamp(-rect.top / scrollable, 0, 1);

    if (heroProgressBar) {
      heroProgressBar.style.width = (pct * 100).toFixed(2) + '%';
    }

    // Intro vs Stage overlay transition (only hide intro when stage inner UI exists)
    const inStages = pct >= 0.10;
    if (heroIntroLayer && one('.hero-stage-inner')) heroIntroLayer.classList.toggle('is-hidden', inStages);
    if (heroStageLayer) heroStageLayer.classList.toggle('is-active', inStages);

    if (inStages) {
      // Pause automatic playback while user is scrubbing
      if (heroScrollVideo && !heroScrollVideo.paused) {
        heroScrollVideo.pause();
      }

      const stageProgress = clamp((pct - 0.10) / 0.90, 0, 1);
      const stageFloat = stageProgress * 5;
      const nextStage = Math.min(4, Math.floor(stageFloat));
      const localProgress = clamp(stageFloat - nextStage, 0, 1);

      if (nextStage !== activeHeroStage) {
        activeHeroStage = nextStage;
        syncHeroStageLabels(true);
      }

      // Map local stage progress directly to that stage's exact video segment
      if (heroScrollVideo && heroScrollVideo.readyState >= 1) {
        const seg = stageTimestamps[nextStage];
        const targetTime = seg.start + localProgress * (seg.end - seg.start);
        if (Math.abs(heroScrollVideo.currentTime - targetTime) > 0.04) {
          heroScrollVideo.currentTime = Number(targetTime.toFixed(3));
        }
      }
    } else {
      if (activeHeroStage !== 0) {
        activeHeroStage = 0;
        syncHeroStageLabels(false);
      }
      // At the very top, allow gentle loop
      if (heroScrollVideo && heroScrollVideo.paused && !heroScrollVideo.dataset.userPaused) {
        heroScrollVideo.play().catch(() => {});
      }
    }
  }

  heroStagePills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      audioFX.switch();
      if (!heroScrollTrack) return;
      const rect = heroScrollTrack.getBoundingClientRect();
      const trackTop = rect.top + (window.scrollY || 0);
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      // Position right at start of that stage
      const targetPct = 0.10 + (idx + 0.08) * (0.90 / 5);
      const targetY = Math.round(trackTop + targetPct * scrollable);
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  if (heroScrollNudge) {
    heroScrollNudge.addEventListener('click', () => {
      audioFX.switch();
      const target = one('#installationFilm') || one('#about');
      if (target) {
        smoothScrollTo(target, 0);
      }
    });
  }

  syncHeroStageLabels(false);

  /* ═════════════════════════════════════════════════════════════════════════
     11c. SCROLL-CONTROLLED INSTALLATION FILM (media/rifloop-installation.mp4)
     8 inspected stages mapped to exact scene transitions in 30.16s footage
     ═════════════════════════════════════════════════════════════════════════ */
  let targetInstallTime = 0;
  let smoothedInstallTime = 0;
  let installScrubActive = false;

  function syncInstallStageUI(animate = false) {
    const stage = installStages[activeInstallStage] || installStages[0];
    const dict = translations[language] || {};
    if (installStageCard) installStageCard.dataset.pos = stage.pos || 'left';
    const applyText = () => {
      if (installStageCount) installStageCount.textContent = `0${activeInstallStage + 1} / 07`;
      if (installStageKicker) installStageKicker.textContent = stage.kicker;
      if (installStageName) installStageName.textContent = dict[stage.labelKey] || stage.fallback;
      if (installStageDesc) installStageDesc.textContent = dict[stage.descKey] || stage.fallbackDesc;
      if (installStageSpecs) installStageSpecs.textContent = stage.specs;
    };
    if (animate && !prefersReducedMotion && installStageName && installStageDesc) {
      installStageName.classList.add('is-swapping');
      installStageDesc.classList.add('is-swapping');
      if (installStageSpecs) installStageSpecs.classList.add('is-swapping');
      setTimeout(() => {
        applyText();
        installStageName.classList.remove('is-swapping');
        installStageDesc.classList.remove('is-swapping');
        if (installStageSpecs) installStageSpecs.classList.remove('is-swapping');
      }, 65);
    } else {
      applyText();
    }
    installStagePills.forEach((pill, i) => {
      const isAct = i === activeInstallStage;
      pill.classList.toggle('is-active', isAct);
      pill.setAttribute('aria-selected', String(isAct));
    });
  }

  function applyInstallVideoTime(targetTime) {
    if (!installVideo || !installMetadataReady) return;
    if (installVideo.seeking) {
      pendingInstallTime = targetTime;
      return;
    }
    if (Math.abs(installVideo.currentTime - targetTime) > 0.008) {
      installVideo.currentTime = Number(targetTime.toFixed(3));
    }
  }

  function flushInstallScrub() {
    installRafId = null;
    installScrubActive = false;
    if (!installMetadataReady || prefersReducedMotion) return;
    applyInstallVideoTime(targetInstallTime);
    if (installTimeReadout) {
      installTimeReadout.textContent = `${targetInstallTime.toFixed(1).padStart(4, '0')}s / ${installDuration.toFixed(1)}s`;
    }
  }

  if (installVideo) {
    installVideo.muted = true;
    installVideo.autoplay = false;
    installVideo.loop = false;
    installVideo.pause();

    if (prefersReducedMotion) {
      installVideo.controls = true;
    }

    installVideo.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(installVideo.duration) && installVideo.duration > 0) {
        installDuration = installVideo.duration;
        installStages[installStages.length - 1].end = installDuration;
      }
      installMetadataReady = true;
      // Pre-warm hardware video decoder silently so first scroll scrub has zero decode lag
      if (!prefersReducedMotion) {
        installVideo.play().then(() => {
          installVideo.pause();
          updateInstallationFilm();
        }).catch(() => {
          installVideo.pause();
          updateInstallationFilm();
        });
      } else {
        installVideo.pause();
        updateInstallationFilm();
      }
    });

    // Pre-cache video into memory Blob on fast desktop connections for zero-latency GitHub Pages / CDN scrubbing
    if (!prefersReducedMotion && !(navigator.connection && navigator.connection.saveData)) {
      window.addEventListener('load', () => {
        const srcEl = installVideo.querySelector('source');
        const videoUrl = srcEl ? srcEl.getAttribute('src') : installVideo.currentSrc;
        if (!videoUrl || videoUrl.startsWith('blob:')) return;
        fetch(videoUrl, { cache: 'force-cache' })
          .then(res => (res.ok ? res.blob() : null))
          .then(blob => {
            if (!blob) return;
            const blobUrl = URL.createObjectURL(blob);
            const savedTime = targetInstallTime || installVideo.currentTime || 0;
            installVideo.src = blobUrl;
            installVideo.load();
            installVideo.addEventListener('loadedmetadata', () => {
              installMetadataReady = true;
              installVideo.currentTime = Number(clamp(savedTime, 0, installDuration).toFixed(3));
              installVideo.pause();
            }, { once: true });
          })
          .catch(() => { });
      }, { once: true });
    }

    installVideo.addEventListener('seeked', () => {
      if (pendingInstallTime !== null && !prefersReducedMotion) {
        const nextTime = pendingInstallTime;
        pendingInstallTime = null;
        applyInstallVideoTime(nextTime);
      }
    });

    installVideo.addEventListener('error', () => {
      installVideo.controls = true;
    });

    if (installVideo.readyState >= 1) {
      if (Number.isFinite(installVideo.duration) && installVideo.duration > 0) {
        installDuration = installVideo.duration;
        installStages[installStages.length - 1].end = installDuration;
      }
      installMetadataReady = true;
    }
  }

  function updateInstallationFilm(forcedPct = null) {
    if (!installScrollTrack) return;

    let pct = forcedPct;
    if (pct === null) {
      const rect = installScrollTrack.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      pct = clamp(-rect.top / scrollable, 0, 1);
    }

    if (installProgressBar) {
      installProgressBar.style.width = `${(pct * 100).toFixed(2)}%`;
    }
    if (installHeader) {
      installHeader.classList.toggle('is-compact', pct > 0.06);
    }

    if (prefersReducedMotion) return;

    targetInstallTime = pct * installDuration;

    let nextStage = installStages.length - 1;
    for (let i = 0; i < installStages.length; i++) {
      if (targetInstallTime < installStages[i].end || i === installStages.length - 1) {
        nextStage = i;
        break;
      }
    }
    if (nextStage !== activeInstallStage) {
      activeInstallStage = nextStage;
      syncInstallStageUI(true);
    }

    if (!installScrubActive) {
      installScrubActive = true;
      installRafId = requestAnimationFrame(flushInstallScrub);
    }
  }

  if (hasGSAP && hasScrollTrigger && installScrollTrack && !prefersReducedMotion) {
    ScrollTrigger.create({
      trigger: installScrollTrack,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => updateInstallationFilm(self.progress)
    });
  }

  function scheduleInstallFilmUpdate() {
    updateInstallationFilm();
  }

  installStagePills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      if (!installScrollTrack) return;
      const stage = installStages[idx];
      if (!stage) return;
      const rect = installScrollTrack.getBoundingClientRect();
      const trackTop = rect.top + (window.scrollY || 0);
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const midTime = (stage.start + stage.end) * 0.5;
      const targetPct = clamp(midTime / installDuration, 0, 1);
      const targetY = Math.round(trackTop + targetPct * scrollable);
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
    pill.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + installStagePills.length) % installStagePills.length;
        installStagePills[nextIdx].focus();
        installStagePills[nextIdx].click();
      }
    });
  });

  syncInstallStageUI();

  /* ═════════════════════════════════════════════════════════════════════════
     12. RAIL SCROLL SHOWCASE & MOUSE DRAG / TOUCH INTERACTION
     ═════════════════════════════════════════════════════════════════════════ */
  const railScroll = one('#railScroll'), railTrack = one('#railTrack');
  const railProgress = one('#railBar'), progress = one('#pageProgress');
  const manifestoPhoto = one('.manifesto-photo img');
  let ticking = false;
  let lastScrollY = window.scrollY || 0;
  let lastScrollTime = performance.now();

  function clamp(x, min, max) { return Math.max(min, Math.min(max, x)); }

  function renderScroll() {
    ticking = false;
    const scrollY = window.scrollY || 0;
    lastScrollY = scrollY;
    lastScrollTime = performance.now();

    header.classList.toggle('is-scrolled', scrollY > 25);
    const fullHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollPct = clamp(scrollY / fullHeight, 0, 1);
    progress.style.width = `${scrollPct * 100}%`;

    // Fallback parallax when ScrollTrigger is unavailable (avoid fighting GSAP transforms)
    if (!hasScrollTrigger && heroVideo && scrollY < window.innerHeight) {
      const scale = 1.035 - (scrollY / window.innerHeight) * 0.05;
      heroVideo.style.transform = `scale(${Math.max(0.98, scale).toFixed(3)})`;
    }

    if (!hasScrollTrigger && manifestoPhoto && !prefersReducedMotion) {
      const r = manifestoPhoto.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        manifestoPhoto.style.transform = `translate3d(0, ${(r.top * -0.05).toFixed(1)}px, 0)`;
      }
    }

    const targetY = window.innerHeight * (window.innerWidth <= 730 ? 0.72 : 0.53);
    let best = Infinity, closest = 1;
    steps.forEach(step => {
      const rect = step.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - targetY);
      if (distance < best) { best = distance; closest = Number(step.dataset.stage); }
    });
    if (activeStage !== closest) updateStage(closest);

    updateScrollStory();
    scheduleInstallFilmUpdate();
    updateActiveNav();
    updateFieldFromScroll();
    updateAtlas();
    updateTelemetryHUD(scrollPct);

    const desktop = window.innerWidth > 730;
    if (desktop && railScroll && railTrack) {
      const rect = railScroll.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const pct = clamp(-rect.top / scrollable, 0, 1);
      const trackWidth = railTrack.scrollWidth;
      const distance = Math.max(0, trackWidth - window.innerWidth + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--edge') || '84') + 48);
      railTrack.style.transform = `translate3d(${-pct * distance}px,0,0)`;
      if (railProgress) railProgress.style.width = `${pct * 100}%`;
    } else if (railTrack) {
      railTrack.style.transform = 'none';
    }
  }

  function scheduleScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(renderScroll);
    }
  }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll, { passive: true });
  window.addEventListener('load', scheduleScroll);
  renderScroll();

  /* ═════════════════════════════════════════════════════════════════════════
     13. COVERAGE MAP, CLIENT HANDOFF & CONTACT BRIEF GENERATOR
     ═════════════════════════════════════════════════════════════════════════ */
  const locationField = one('#location');
  const serviceField = one('#service');
  const scopeChips = all('.scope-chip');
  let userEditedLocation = false;
  let userEditedService = false;

  if (locationField) {
    locationField.addEventListener('input', (e) => {
      if (e.isTrusted) userEditedLocation = Boolean(locationField.value.trim());
    });
  }
  if (serviceField) {
    serviceField.addEventListener('change', (e) => {
      if (e.isTrusted) userEditedService = true;
      scopeChips.forEach(c => c.classList.toggle('is-active', c.dataset.scope === serviceField.value));
    });
  }

  // Coverage section (#coverage)
  const regionData = {
    'Brussels': {
      kicker: 'REGIONAL ENQUIRY · BRUSSELS',
      title: 'Brussels Capital Region',
      desc: 'Available for urban micro-trenching, ODF data center cross-connects, commercial campus links, and precision splicing enquiries subject to project scope.',
      items: ['URBAN CIVIL & MICRODUCTS', 'DATA CENTER & ENTERPRISE', 'OTDR VERIFICATION']
    },
    'Flanders': {
      kicker: 'REGIONAL ENQUIRY · FLANDERS',
      title: 'Flanders Region',
      desc: 'Available for FTTH/FTTB corridor builds, industrial park duct networks, pneumatic cable blowing, and subcontractor field execution subject to scope.',
      items: ['FTTH & INDUSTRIAL PARKS', 'PNEUMATIC CABLE BLOWING', 'CIVIL SUBCONTRACTING']
    },
    'Limburg & Liège': {
      kicker: 'REGIONAL ENQUIRY · LIMBURG & LIÈGE',
      title: 'Limburg & Liège Corridor',
      desc: 'Available for inter-site fiber routes, logistics warehouse connectivity, fusion splicing closures, and OTDR certification enquiries.',
      items: ['LOGISTICS & CAMPUS LINKS', 'FUSION SPLICING & CLOSURES', 'CERTIFIED HANDOVER']
    },
    'Wallonia': {
      kicker: 'REGIONAL ENQUIRY · WALLONIA',
      title: 'Wallonia Region',
      desc: 'Available for regional civil & duct pathways, municipal connectivity routes, and private fiber installation enquiries subject to site feasibility.',
      items: ['DUCT & CHAMBER BUILDS', 'MUNICIPAL & PRIVATE LINKS', 'OPTICAL TESTING']
    }
  };

  let activeCoverageRegion = 'Brussels';
  const covNodes = all('#mapArt .map-node');
  const covTabs = all('.region-tab');
  const covSignal = one('#coverageSignalLine');

  function selectCoverageRegion(region) {
    const info = regionData[region];
    if (!info) return;
    activeCoverageRegion = region;
    covNodes.forEach(n => n.classList.toggle('active', n.dataset.covRegion === region));
    covTabs.forEach(t => {
      const act = t.dataset.covBtn === region;
      t.classList.toggle('is-active', act);
      t.setAttribute('aria-selected', String(act));
    });
    const activeNode = covNodes.find(n => n.dataset.covRegion === region);
    if (covSignal && activeNode && activeNode.dataset.x && activeNode.dataset.y) {
      covSignal.setAttribute('x2', activeNode.dataset.x);
      covSignal.setAttribute('y2', activeNode.dataset.y);
    }
    if (one('#covKicker')) one('#covKicker').textContent = info.kicker;
    if (one('#covTitle')) one('#covTitle').textContent = info.title;
    if (one('#covDesc')) one('#covDesc').textContent = info.desc;
    if (one('#covList')) one('#covList').innerHTML = info.items.map(s => `<li>${s}</li>`).join('');
    if (one('#regionContactLabel')) one('#regionContactLabel').textContent = `Discuss a project in ${region}`;
  }

  covNodes.forEach(node => {
    node.addEventListener('click', () => {
      audioFX.switch();
      selectCoverageRegion(node.dataset.covRegion);
    });
    node.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        audioFX.switch();
        selectCoverageRegion(node.dataset.covRegion);
      }
    });
  });

  covTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      audioFX.switch();
      selectCoverageRegion(tab.dataset.covBtn);
    });
  });

  const regionContactBtn = one('#regionContactBtn');
  if (regionContactBtn) {
    regionContactBtn.addEventListener('click', () => {
      audioFX.click();
      if (locationField && (!userEditedLocation || !locationField.value.trim())) {
        locationField.value = activeCoverageRegion;
        locationField.dispatchEvent(new Event('input', { bubbles: true }));
      }
      document.dispatchEvent(new CustomEvent('rifloop:region-selected', { detail: { region: activeCoverageRegion } }));
      smoothScrollTo(one('#contact'), -20);
    });
  }

  // Optional non-destructive sector handoff from <rifloop-clients>
  const sectorToService = [
    'Telecom Project',
    'Civil Works & Trenching',
    'Civil Works & Trenching',
    'Cable Blowing & Installation',
    'Business / Private Installation',
    'Data Center Infrastructure'
  ];
  document.addEventListener('sectorchange', (e) => {
    if (userEditedService || !serviceField || !e.detail) return;
    const mapped = sectorToService[e.detail.index];
    if (mapped) {
      serviceField.value = mapped;
      scopeChips.forEach(c => c.classList.toggle('is-active', c.dataset.scope === mapped));
    }
  });

  scopeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      audioFX.switch();
      userEditedService = true;
      scopeChips.forEach(c => c.classList.toggle('is-active', c === chip));
      if (serviceField && chip.dataset.scope) {
        serviceField.value = chip.dataset.scope;
        serviceField.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });

  function buildBriefText(form) {
    const fields = new FormData(form);
    return [
      'RIFLOOP — PROJECT ENQUIRY BRIEF',
      '=================================',
      `Name: ${fields.get('name') || '—'}`,
      `Company: ${fields.get('company') || '—'}`,
      `Email: ${fields.get('email') || '—'}`,
      `Phone: ${fields.get('phone') || '—'}`,
      `Project Type: ${fields.get('service') || '—'}`,
      `Project Location: ${fields.get('location') || '—'}`,
      '',
      'Project description:',
      String(fields.get('message') || '').trim() || '—',
      '',
      'Generated locally on RIFLOOP website (no server storage).'
    ].join('\n');
  }

  const enquiryForm = one('#enquiryForm');
  const formNote = one('#formNote');

  const downloadBriefBtn = one('#downloadBriefBtn');
  if (downloadBriefBtn && enquiryForm) {
    downloadBriefBtn.addEventListener('click', () => {
      if (!enquiryForm.reportValidity()) return;
      audioFX.click();
      const blob = new Blob([buildBriefText(enquiryForm)], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rifloop-project-brief.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (formNote) {
        formNote.textContent = 'Project brief downloaded locally (rifloop-project-brief.txt). Nothing was sent to a server.';
        formNote.classList.add('feedback');
      }
    });
  }

  const copyBriefBtn = one('#copyBriefBtn');
  if (copyBriefBtn && enquiryForm) {
    copyBriefBtn.addEventListener('click', async () => {
      if (!enquiryForm.reportValidity()) return;
      audioFX.click();
      try {
        await navigator.clipboard.writeText(buildBriefText(enquiryForm));
        if (formNote) {
          formNote.textContent = 'Project brief copied to clipboard. Paste it into an email to contact@riform.be.';
          formNote.classList.add('feedback');
        }
      } catch {
        if (formNote) {
          formNote.textContent = 'Clipboard unavailable — please use Download Brief or Request a Quote.';
        }
      }
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      audioFX.milestone();
      const fields = new FormData(form);
      const body = buildBriefText(form);
      window.location.href = `mailto:contact@riform.be?subject=${encodeURIComponent('RIFLOOP | Quote request — ' + fields.get('service') + ' — ' + fields.get('name'))}&body=${encodeURIComponent(body)}`;
      if (formNote) {
        formNote.textContent = labels[language].message;
        formNote.classList.add('feedback');
      }
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     14. CINEMATIC GSAP TIMELINES & SCROLL STORYTELLING
     ═════════════════════════════════════════════════════════════════════════ */
  function initGSAPStorytelling() {
    if (!hasGSAP || prefersReducedMotion) return;
    gsapReady = true;
    initSplitHeadings();

    // 1. Hero Entrance Master Timeline (fast & crisp)
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    all('#top .reveal').forEach(el => el.classList.add('in'));

    heroTl
      .fromTo('#header', { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 })
      .fromTo('.hero-topline', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, '-=0.3')
      .fromTo('.hero-overline', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, '-=0.25')
      .fromTo('.hero-title span', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06 }, '-=0.25')
      .fromTo('.hero-bottom-copy', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.3')
      .fromTo('.hero-footer', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, '-=0.25');

    if (!hasScrollTrigger) return;

    // 2. About / Manifesto Storytelling & Parallax
    if (one('#about')) {
      gsap.from('#about .manifesto-main > *', {
        scrollTrigger: {
          trigger: '#about',
          start: 'top 78%',
          toggleActions: 'play none none none'
        },
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power2.out',
        onComplete: () => {
          all('#about .reveal').forEach(el => el.classList.add('in'));
        }
      });

      if (manifestoPhoto) {
        gsap.to(manifestoPhoto, {
          y: 45,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      }
    }

    // 3. Lifecycle Strip Stagger (6 phases)
    const lifecycleGrid = one('.lifecycle-grid');
    if (lifecycleGrid) {
      gsap.fromTo('.lifecycle-step',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lifecycleGrid,
            start: 'top 84%',
            once: true
          },
          onComplete: () => {
            all('.lifecycle-step.reveal').forEach(el => el.classList.add('in'));
          }
        }
      );
    }

    // 4. Services Grid Staggered 3D Lift & Technical SVG Draw-In
    const servicesGrid = one('#expertise .service-grid-v2');
    if (servicesGrid) {
      gsap.fromTo('#expertise .service',
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesGrid,
            start: 'top 80%',
            once: true
          },
          onComplete: () => {
            all('#expertise .reveal').forEach(el => el.classList.add('in'));
          }
        }
      );

      const rackPorts = all('.rack-ports i.active');
      if (rackPorts.length) {
        gsap.fromTo(rackPorts,
          { opacity: 0.25, scaleY: 0.6 },
          {
            opacity: 1,
            scaleY: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.service-datacenter',
              start: 'top 82%',
              once: true
            }
          }
        );
      }
    }

    // 5. Film / Precision Video & Copy Opposing Parallax
    const filmSection = one('#film');
    if (filmSection && precisionVideo) {
      gsap.to(precisionVideo, {
        y: 35,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: filmSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      });
      const filmCopy = one('#film .film-copy');
      if (filmCopy) {
        gsap.fromTo(filmCopy,
          { y: 30, opacity: 0.7 },
          {
            y: -25,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: filmSection,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 1.2
            }
          }
        );
      }
    }

    // 5b. Sectors Grid Stagger
    const sectorsGrid = one('.sectors-grid');
    if (sectorsGrid) {
      gsap.fromTo('.sector-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectorsGrid,
            start: 'top 82%',
            once: true
          },
          onComplete: () => {
            all('#sectors .reveal').forEach(el => el.classList.add('in'));
          }
        }
      );
    }

    // 5c. Projects Blueprint Stagger
    const projectsGrid = one('.projects-grid');
    if (projectsGrid) {
      gsap.fromTo('.project-blueprint',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: projectsGrid,
            start: 'top 82%',
            once: true
          },
          onComplete: () => {
            all('#projects .reveal').forEach(el => el.classList.add('in'));
          }
        }
      );
    }

    // 6. Values Cards Stagger
    const valuesGrid = one('.values-grid');
    if (valuesGrid) {
      gsap.fromTo('.value-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: valuesGrid,
            start: 'top 80%',
            once: true
          },
          onComplete: () => {
            all('#values .reveal').forEach(el => el.classList.add('in'));
          }
        }
      );
    }

    // 7. Contact Section Stagger
    const contactGrid = one('.contact-inner');
    if (contactGrid) {
      gsap.fromTo('.contact-inner > *',
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactGrid,
            start: 'top 80%',
            once: true
          },
          onComplete: () => {
            all('#contact .reveal').forEach(el => el.classList.add('in'));
          }
        }
      );
    }

    // 8. Safety batch so all remaining .reveal elements unlock smoothly
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%',
      once: true,
      onEnter: batch => batch.forEach(el => el.classList.add('in'))
    });

    // (Process stage tracking & Atlas SVG path/pulse synchronization are handled cleanly by renderScroll() -> updateStage() and updateAtlas() so there is a single source of truth.)

    // 8b. ScrollTrigger scrub enhancements (signal band & process schematic depth)
    const signalTrack = one('.signal-band-track');
    if (signalTrack) {
      gsap.to(signalTrack, {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.signal-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7
        }
      });
    }

    if (diagramCard && one('#method')) {
      gsap.fromTo(diagramCard,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#method',
            start: 'top 80%',
            once: true
          }
        }
      );
    }

    // 10. Section accent lines
    all('.section-heading, .manifesto-copy, .atlas-intro, .field-intro').forEach(el => {
      const line = document.createElement('span');
      line.className = 'section-accent-line';
      el.prepend(line);
      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        once: true,
        onEnter: () => line.classList.add('is-visible')
      });
    });

    // (Network Atlas chapters are driven by updateAtlas() via CSS .is-active transitions.)

    // 12. Field cinema section heading parallax
    const fieldSection = one('#field');
    if (fieldSection) {
      gsap.from('#fieldTitle span, #fieldTitle em', {
        y: 50,
        opacity: 0,
        duration: 0.95,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: fieldSection,
          start: 'top 72%',
          toggleActions: 'play none none none'
        }
      });
    }

    // 13. Footer stagger reveal
    const footer = one('#footer') || one('footer');
    if (footer) {
      gsap.from(footer.children, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    }

    // Initial ScrollTrigger refresh
    ScrollTrigger.refresh();
  }

  // Trigger GSAP storytelling after DOM loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGSAPStorytelling);
  } else {
    initGSAPStorytelling();
  }
  window.addEventListener('load', () => {
    if (hasScrollTrigger) ScrollTrigger.refresh();
  });

  /* ── LAZY IMAGE LOAD FADE-IN ── */
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.classList.add('loaded');
        imgObserver.unobserve(img);
      }
    }), { rootMargin: '100px 0px' });
    all('img[loading="lazy"]').forEach(img => imgObserver.observe(img));
  }

})();
