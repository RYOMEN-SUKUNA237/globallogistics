export interface ServiceBenefit {
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface ServiceType {
  title: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceStat {
  value: string;
  label: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  whyChooseTitle: string;
  whyChooseIntro: string;
  benefits: ServiceBenefit[];
  serviceTypesTitle: string;
  serviceTypesIntro: string;
  serviceTypes: ServiceType[];
  processTitle: string;
  processIntro: string;
  processSteps: ProcessStep[];
  stats: ServiceStat[];
  ctaTitle: string;
  ctaDescription: string;
  galleryImages: { src: string; alt: string }[];
}

export const serviceDetails: ServiceDetail[] = [
  // ─── FRET AÉRIEN ─────────────────────────────────────────────────
  {
    slug: 'air-freight',
    title: 'Fret aérien',
    tagline: 'Solutions mondiales de fret aérien rapides, fiables et sécurisées',
    heroImage: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le fret aérien ?',
    overviewParagraphs: [
      'Le fret aérien consiste à acheminer des marchandises par avion — l\'une des méthodes les plus rapides et les plus fiables pour transporter des cargaisons d\'un continent à l\'autre. Qu\'il s\'agisse d\'équipements électroniques de haute valeur, de produits pharmaceutiques urgents ou de marchandises commerciales sensibles aux délais, le fret aérien garantit une livraison rapide et sûre.',
      'Chez Global Express Logistics, nous nous appuyons sur des partenariats stratégiques avec les principales compagnies aériennes et transporteurs cargo dans plus de 500 aéroports à travers le monde. Notre infrastructure de suivi avancée offre une visibilité en temps réel du décollage à l\'atterrissage, pour une sérénité totale tout au long du trajet.',
      'Forte de décennies d\'expérience dans la gestion de la logistique aérienne complexe, notre équipe veille à ce que chaque expédition soit traitée avec précision — de la documentation et la conformité douanière jusqu\'à la livraison du dernier kilomètre.',
    ],
    whyChooseTitle: 'Pourquoi choisir le fret aérien ?',
    whyChooseIntro: 'Le fret aérien est le mode privilégié des entreprises exigeant rapidité, sécurité et portée mondiale :',
    benefits: [
      { icon: 'Zap', title: 'Rapidité inégalée', description: 'Le fret aérien livre vos marchandises en quelques jours au lieu de plusieurs semaines. Idéal pour les envois urgents, périssables et les chaînes d\'approvisionnement critiques.' },
      { icon: 'Globe', title: 'Connectivité mondiale', description: 'Accédez à un vaste réseau de plus de 500 aéroports internationaux. Expédiez vers pratiquement toute destination dans le monde.' },
      { icon: 'Shield', title: 'Sécurité renforcée', description: 'Des protocoles de sécurité stricts, une manutention inviolable et des contrôles rigoureux réduisent au minimum les risques d\'avarie, de vol ou de perte.' },
      { icon: 'Thermometer', title: 'Température dirigée', description: 'Des soutes et conteneurs climatisés spécialisés maintiennent des températures précises pour les produits pharmaceutiques, biologiques et périssables.' },
      { icon: 'BarChart3', title: 'Coûts de stock réduits', description: 'Des délais de transit plus courts signifient moins de capitaux immobilisés en stock, moins de besoins d\'entreposage et une mise sur le marché accélérée.' },
      { icon: 'Eye', title: 'Suivi en temps réel', description: 'Notre système de suivi exclusif fournit des mises à jour en direct à chaque étape — de l\'enlèvement au dédouanement jusqu\'à la livraison finale.' },
    ],
    serviceTypesTitle: 'Nos services de fret aérien',
    serviceTypesIntro: 'Global Express Logistics propose une gamme complète de solutions aériennes adaptées à chaque besoin :',
    serviceTypes: [
      { title: 'Fret aérien standard', description: 'Fret aérien économique sur vols commerciaux réguliers. Idéal pour les marchandises générales avec des délais de 3 à 7 jours ouvrés selon l\'itinéraire.', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Fret aérien express', description: 'Prise en charge prioritaire et départ sur le prochain vol disponible pour vos envois critiques. Livraison garantie sous 24 à 72 heures vers les grandes métropoles mondiales.', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Services d\'affrètement (Charter)', description: 'Avion dédié pour vos cargaisons hors gabarit, volumineuses ou stratégiques. Contrôle total des horaires, itinéraires et opérations de manutention.', image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Transport sous température dirigée', description: 'Chaîne du froid conforme GDP pour produits pharmaceutiques, biologiques et denrées sensibles. Solutions actives et passives avec surveillance continue.', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Services de groupage', description: 'Partagez l\'espace soute avec d\'autres chargeurs pour réduire vos coûts sans sacrifier la vitesse. Idéal pour les envois de taille modeste.', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Gestion des matières dangereuses', description: 'Manutention certifiée IATA pour produits chimiques, batteries lithium et marchandises réglementées. Conformité totale et emballages spécialisés.', image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le fret aérien chez Global Express Logistics',
    processIntro: 'Notre processus aérien simplifié garantit efficacité et transparence à chaque étape :',
    processSteps: [
      { step: 1, title: 'Conseil & réservation', description: 'Nos experts évaluent vos besoins, recommandent le niveau de service optimal et coordonnent la réservation avec nos partenaires aériens.' },
      { step: 2, title: 'Emballage & documentation', description: 'Nous vérifions l\'emballage selon les normes aériennes et préparons tous les documents requis : LTA, déclarations en douane et certificats d\'origine.' },
      { step: 3, title: 'Dédouanement', description: 'Nos courtiers en douane agréés gèrent toutes les formalités import/export, droits et conformités pour éviter tout blocage.' },
      { step: 4, title: 'Manutention & embarquement', description: 'La cargaison est acheminée à l\'aéroport de départ, contrôlée, pesée et chargée en toute sécurité à bord de l\'appareil désigné.' },
      { step: 5, title: 'Surveillance en vol', description: 'Suivi GPS en temps réel et mises à jour continues tout au long du vol. Notre centre opérationnel veille 24h/24 sur chaque expédition.' },
      { step: 6, title: 'Arrivée & livraison finale', description: 'À l\'atterrissage, nous coordonnons le dédouanement à destination, le dégroupage si nécessaire et la livraison du dernier kilomètre.' },
    ],
    stats: [
      { value: '500+', label: 'Aéroports desservis' },
      { value: '150+', label: 'Pays couverts' },
      { value: '24-72h', label: 'Livraison express' },
      { value: '99,7%', label: 'Taux de ponctualité' },
    ],
    ctaTitle: 'Prêt à expédier par voie aérienne ?',
    ctaDescription: 'Obtenez un devis de fret aérien personnalisé selon vos spécifications, délais et budget. Réponse sous 2 heures les jours ouvrés.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?fm=jpg&fit=crop&w=600&q=80', alt: 'Chargement avion cargo' },
      { src: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?fm=jpg&fit=crop&w=600&q=80', alt: 'Opérations de fret aérien' },
      { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?fm=jpg&fit=crop&w=600&q=80', alt: 'Fret aérien express' },
    ],
  },

  // ─── FRET MARITIME ───────────────────────────────────────────────
  {
    slug: 'ocean-freight',
    title: 'Fret maritime',
    tagline: 'Transport maritime mondial rentable sur toutes les grandes routes commerciales',
    heroImage: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le fret maritime ?',
    overviewParagraphs: [
      'Le fret maritime est la colonne vertébrale du commerce international, acheminant plus de 80% des marchandises mondiales. Il permet de transporter de gros volumes et des charges lourdes par porte-conteneurs au coût le plus avantageux.',
      'Global Express Logistics offre des services maritimes complets — du conteneur complet (FCL) au groupage (LCL), en passant par les conteneurs frigorifiques et open-top. Nous maintenons des accords stratégiques avec les plus grands armateurs pour garantir tarifs compétitifs et disponibilité d\'espace.',
      'Notre équipe maritime maîtrise les opérations portuaires, les plannings des navires, le courtage en douane et l\'intégration multimodale pour un acheminement fluide du port d\'origine jusqu\'à la destination finale.',
    ],
    whyChooseTitle: 'Pourquoi choisir le fret maritime ?',
    whyChooseIntro: 'Le transport maritime reste incontournable pour les entreprises expédiant d\'importants volumes à l\'international :',
    benefits: [
      { icon: 'DollarSign', title: 'Tarifs très compétitifs', description: 'Le coût unitaire le plus bas pour les expéditions volumineuses, idéal pour les matières premières et les marchandises commerciales en quantité.' },
      { icon: 'Container', title: 'Capacité massive', description: 'Les porte-conteneurs transportent des milliers d\'EVP, accueillant aussi bien les petits lots que les équipements industriels hors gabarit.' },
      { icon: 'Globe', title: 'Routes commerciales mondiales', description: 'Accès à tous les grands ports mondiaux avec services directs, transbordements et navires collecteurs jusqu\'aux ports secondaires.' },
      { icon: 'Leaf', title: 'Empreinte carbone réduite', description: 'À la tonne-kilomètre, le fret maritime émet nettement moins de CO₂ que l\'aérien, en faisant le mode le plus durable.' },
      { icon: 'Box', title: 'Conteneurs polyvalents', description: 'Conteneurs secs standards, reefers, flat racks, open-top et citernes s\'adaptant à pratiquement tout type de marchandise.' },
      { icon: 'ShieldCheck', title: 'Assurance maritime complète', description: 'Une couverture complète protège vos marchandises contre les pertes, avaries et aléas tout au long du voyage en mer.' },
    ],
    serviceTypesTitle: 'Nos services de fret maritime',
    serviceTypesIntro: 'Global Express Logistics fournit des solutions maritimes de bout en bout adaptées à vos échanges commerciaux :',
    serviceTypes: [
      { title: 'Conteneur complet (FCL)', description: 'Utilisation exclusive de conteneurs 20 ou 40 pieds. Idéal pour les gros volumes exigeant un espace dédié, moins de manipulations et un traitement accéléré.', image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Groupage maritime (LCL)', description: 'Partagez un conteneur avec d\'autres expéditeurs pour optimiser les coûts des plus petits lots. Consolidation à l\'origine et dégroupage à destination.', image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Conteneurs frigorifiques (Reefer)', description: 'Conteneurs sous température contrôlée de -30 °C à +30 °C pour produits frais, pharmaceutiques et chimiques avec surveillance continue.', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Vrac & fret de projet', description: 'Manutention spécialisée pour cargaisons hors gabarit et colis lourds : affrètement, grues lourdes et ingénierie de transport.', image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Port à port & porte à porte', description: 'Prestations flexibles du simple acheminement portuaire à la solution complète incluant pré-acheminement, douane et livraison finale.', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Courtage en douane & conformité', description: 'Dédouanement intégré aux ports de départ et d\'arrivée : classement tarifaire, optimisation des droits et gestion documentaire complète.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le fret maritime chez Global Express Logistics',
    processIntro: 'Notre processus maritime garantit transparence et fiabilité à chaque étape :',
    processSteps: [
      { step: 1, title: 'Évaluation & devis', description: 'Analyse des dimensions, du poids, de la nature de la marchandise et de la destination pour recommander le conteneur et l\'itinéraire optimaux.' },
      { step: 2, title: 'Réservation & allocation d\'espace', description: 'Réservation de l\'espace à bord auprès des armateurs partenaires avec confirmation des horaires de départ et d\'arrivée.' },
      { step: 3, title: 'Empotage & acheminement portuaire', description: 'Mise à disposition du conteneur pour chargement sur site ou empotage en entrepôt, puis transfert routier vers le port de départ.' },
      { step: 4, title: 'Douane export & embarquement', description: 'Traitement des documents d\'exportation, déclarations douanières et chargement du conteneur sur le navire désigné.' },
      { step: 5, title: 'Transit maritime & suivi', description: 'Suivi du navire en temps réel tout au long de la traversée avec communication proactive en cas de changement d\'itinéraire.' },
      { step: 6, title: 'Dédouanement import & livraison', description: 'Gestion du dédouanement à l\'arrivée, enlèvement portuaire et livraison finale jusqu\'à vos locaux.' },
    ],
    stats: [
      { value: '200+', label: 'Ports desservis' },
      { value: '80%', label: 'D\'économie vs aérien' },
      { value: '15-45', label: 'Jours de transit' },
      { value: '50K+', label: 'EVP par an' },
    ],
    ctaTitle: 'Expédiez plus intelligemment par mer',
    ctaDescription: 'Demandez un devis de fret maritime et laissez nos experts concevoir la stratégie d\'expédition la plus rentable pour vos cargaisons.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?fm=jpg&fit=crop&w=600&q=80', alt: 'Porte-conteneurs au port' },
      { src: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?fm=jpg&fit=crop&w=600&q=80', alt: 'Opérations sur terminal à conteneurs' },
      { src: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?fm=jpg&fit=crop&w=600&q=80', alt: 'Logistique maritime' },
    ],
  },

  // ─── TRANSPORT TERRESTRE ─────────────────────────────────────────
  {
    slug: 'land-transport',
    title: 'Transport terrestre',
    tagline: 'Fret routier et ferroviaire fiable à travers les continents',
    heroImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le transport terrestre ?',
    overviewParagraphs: [
      'Le transport terrestre regroupe l\'acheminement des marchandises par route et par rail — le maillon essentiel reliant ports, aéroports, entrepôts et clients finaux. Qu\'il s\'agisse de camions complets sur autoroute, de fret transfrontalier ou de solutions ferroviaires intermodales, il offre souplesse et régularité.',
      'Global Express Logistics exploite un vaste réseau routier doté de flottes suivies par GPS, de conducteurs expérimentés et de plateformes stratégiques. Nos solutions terrestres s\'intègrent parfaitement aux flux aériens et maritimes pour un service porte à porte intégral.',
      'De la palette unique en messagerie (LTL) aux camions complets (FTL) sur des corridors internationaux, notre division terrestre assure ponctualité et visibilité totale.',
    ],
    whyChooseTitle: 'Pourquoi choisir le transport terrestre ?',
    whyChooseIntro: 'Le transport terrestre est le mode le plus polyvalent et accessible de la chaîne logistique :',
    benefits: [
      { icon: 'MapPin', title: 'Couverture porte à porte', description: 'Contrairement à l\'aérien ou au maritime, nos camions livrent directement à toute adresse — centres urbains comme sites industriels isolés.' },
      { icon: 'Clock', title: 'Planification flexible', description: 'Options à la demande, régulières ou en flux tendu : les départs s\'adaptent à la disponibilité de votre marchandise.' },
      { icon: 'BarChart3', title: 'Rentable à l\'échelle régionale', description: 'Sous 2 000 km, le fret routier offre le meilleur compromis entre rapidité et maîtrise des coûts.' },
      { icon: 'Eye', title: 'Suivi GPS de la flotte', description: 'Chaque véhicule est équipé d\'un suivi GPS en temps réel offrant localisation en direct, calcul d\'ETA et alertes de zone.' },
      { icon: 'Truck', title: 'Flotte diversifiée', description: 'Des utilitaires rapides aux semi-remorques, plateaux pour engins lourds et camions frigorifiques.' },
      { icon: 'FileCheck', title: 'Expertise transfrontalière', description: 'Gestion complète des formalités douanières, permis de transit et réglementations pour des passages fluides aux frontières.' },
    ],
    serviceTypesTitle: 'Nos services de transport terrestre',
    serviceTypesIntro: 'Global Express Logistics propose une palette complète de solutions routières et ferroviaires :',
    serviceTypes: [
      { title: 'Camion complet (FTL)', description: 'Véhicule dédié exclusivement à votre cargaison. Sécurité maximale, transit direct et aucune rupture de charge.', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Lot partiel / Messagerie (LTL)', description: 'Transport partagé économique pour les envois ne remplissant pas une remorque complète, avec consolidation sur itinéraires optimisés.', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Fret transfrontalier', description: 'Transport routier international fluide avec gestion douanière intégrée et conformité sur les grands corridors commerciaux.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Fret ferroviaire intermodal', description: 'Associez l\'efficacité longue distance du rail à la flexibilité du camion pour réduire coûts et émissions de CO₂.', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Livraison du dernier kilomètre', description: 'Le maillon final vers le destinataire avec créneaux planifiés, livraison le jour même, preuve photo et signature électronique.', image: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Convois exceptionnels', description: 'Équipements spécialisés et autorisations pour charges lourdes et hors gabarit : remorques multi-essieux, voitures pilotes et études d\'itinéraires.', image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le transport terrestre chez Global Express Logistics',
    processIntro: 'Nos opérations routières reposent sur la réactivité et la maîtrise des trajets :',
    processSteps: [
      { step: 1, title: 'Planification & optimisation', description: 'Calcul des itinéraires les plus rapides et économiques tenant compte du trafic, des frontières et des fenêtres de livraison.' },
      { step: 2, title: 'Affectation & départ', description: 'Sélection du véhicule adapté à votre chargement et transmission des manifestes numériques au conducteur.' },
      { step: 3, title: 'Enlèvement & chargement', description: 'Arrivée dans le créneau convenu, contrôle, arrimage sécurisé et enregistrement photographique de la cargaison.' },
      { step: 4, title: 'Suivi GPS continu', description: 'Surveillance 24h/24 de l\'avancement, des temps de conduite réglementaires et du respect des horaires.' },
      { step: 5, title: 'Passage des frontières', description: 'Pré-dédouanement des documents pour réduire les délais d\'attente aux postes frontaliers.' },
      { step: 6, title: 'Livraison & preuve de remise', description: 'Remise à destination avec signature électronique, géolocalisation et confirmation instantanée.' },
    ],
    stats: [
      { value: '5 000+', label: 'Véhicules en flotte' },
      { value: '98,5%', label: 'Livraisons à temps' },
      { value: '24/7', label: 'Suivi GPS' },
      { value: '40+', label: 'Pays par route' },
    ],
    ctaTitle: 'Acheminez vos marchandises par la route',
    ctaDescription: 'Obtenez un devis routier compétitif. D\'une palette unique à une flotte entière, nous avons la capacité de livrer.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?fm=jpg&fit=crop&w=600&q=80', alt: 'Camion sur autoroute' },
      { src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?fm=jpg&fit=crop&w=600&q=80', alt: 'Opérations de flotte' },
      { src: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?fm=jpg&fit=crop&w=600&q=80', alt: 'Transport ferroviaire intermodal' },
    ],
  },

  // ─── COURRIER EXPRESS ────────────────────────────────────────────
  {
    slug: 'express-courier',
    title: 'Courrier express',
    tagline: 'Livraison ultra-rapide de colis et documents dans des délais garantis',
    heroImage: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le courrier express ?',
    overviewParagraphs: [
      'Le courrier express est le service rapide premium de Global Express Logistics conçu pour les colis, plis et petits paquets nécessitant une livraison garantie dans des délais stricts. De la course le jour même à l\'envoi international J+1, il allie vitesse et fiabilité.',
      'Notre réseau express s\'appuie sur des coursiers dédiés, des emplacements prioritaires sur les vols commerciaux et des centres de tri stratégiques. Chaque colis reçoit un numéro de suivi unique actualisé en continu.',
      'Documents juridiques urgents, commandes e-commerce prioritaires, échantillons médicaux ou pièces détachées critiques : nous tenons vos promesses auprès de vos clients.',
    ],
    whyChooseTitle: 'Pourquoi choisir le courrier express ?',
    whyChooseIntro: 'Lorsque chaque minute compte, le courrier express s\'impose comme la solution de référence :',
    benefits: [
      { icon: 'Zap', title: 'Livraison le jour même', description: 'Pour les envois locaux et régionaux, notre service jour J garantit une remise en quelques heures après enlèvement.' },
      { icon: 'Clock', title: 'Délais garantis', description: 'Engagements fermes — 2h, 4h, jour même, lendemain ou 48h — avec suivi rigoureux de chaque étape.' },
      { icon: 'Bell', title: 'Notifications en temps réel', description: 'Alertes automatiques par e-mail à chaque jalon : enlèvement, transit, mise en livraison et remise.' },
      { icon: 'FileCheck', title: 'Signature à la livraison', description: 'Preuve de livraison électronique avec signature du destinataire, photo et horodatage GPS.' },
      { icon: 'Package', title: 'Emballage adapté', description: 'Des enveloppes sécurisées aux colis fragiles avec protection renforcée et étiquetage complet.' },
      { icon: 'Headphones', title: 'Support prioritaire', description: 'Assistance dédiée et gestion proactive de vos envois urgents par nos équipes opérationnelles.' },
    ],
    serviceTypesTitle: 'Nos services de courrier express',
    serviceTypesIntro: 'Global Express Logistics propose plusieurs niveaux d\'urgence selon vos impératifs :',
    serviceTypes: [
      { title: 'Express Jour Même', description: 'L\'option la plus rapide pour les livraisons urbaines et régionales : enlèvement sous 60 minutes et livraison en 2 à 4 heures.', image: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'National Lendemain (J+1)', description: 'Livraison garantie le jour ouvré suivant partout sur le territoire avec suivi complet et preuve de remise.', image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Express International', description: 'Livraison internationale prioritaire en 1 à 3 jours ouvrés incluant pré-dédouanement et suivi transfrontalier.', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Expédition E-Commerce', description: 'Expéditions rapides intégrées pour boutiques en ligne avec génération d\'étiquettes et page de suivi dédiée.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Coursier médical & laboratoire', description: 'Transport spécialisé d\'échantillons biologiques et produits médicaux sous température contrôlée et traçabilité stricte.', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Livraison gants blancs', description: 'Remise haut de gamme avec installation sur place, déballage et reprise des emballages pour produits de valeur.', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le courrier express',
    processIntro: 'Un parcours conçu pour la rapidité et la simplicité :',
    processSteps: [
      { step: 1, title: 'Réservation immédiate', description: 'Planifiez un enlèvement en quelques secondes en ligne ou par téléphone selon votre niveau d\'urgence.' },
      { step: 2, title: 'Enlèvement rapide', description: 'Un coursier est dépêché immédiatement. En formule urgente, l\'enlèvement s\'effectue en moins de 60 minutes.' },
      { step: 3, title: 'Traitement prioritaire', description: 'Vos plis et colis bénéficient d\'un passage prioritaire dans nos hubs de tri et sur nos lignes aériennes ou routières.' },
      { step: 4, title: 'Suivi en direct', description: 'Visualisez la progression exacte de votre colis en temps réel et recevez des notifications à chaque étape.' },
      { step: 5, title: 'Tournée finale', description: 'Un coursier local prend en charge le colis à l\'arrivée pour la remise directe au destinataire.' },
      { step: 6, title: 'Livré & confirmé', description: 'Signature numérique du destinataire et confirmation immédiate avec preuve de livraison complète.' },
    ],
    stats: [
      { value: '60 min', label: 'Délai d\'enlèvement' },
      { value: '99,2%', label: 'Taux de ponctualité' },
      { value: '2-4h', label: 'Livraison jour J' },
      { value: '1M+', label: 'Colis par mois' },
    ],
    ctaTitle: 'Besoin d\'une livraison urgente ?',
    ctaDescription: 'Planifiez un enlèvement express dès maintenant ou demandez un devis instantané pour votre envoi prioritaire.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?fm=jpg&fit=crop&w=600&q=80', alt: 'Livraison par coursier express' },
      { src: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?fm=jpg&fit=crop&w=600&q=80', alt: 'Centre de tri de colis' },
      { src: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80', alt: 'Express international' },
    ],
  },

  // ─── ENTREPOSAGE ET DISTRIBUTION ─────────────────────────────────
  {
    slug: 'warehousing',
    title: 'Entreposage et distribution',
    tagline: 'Solutions de stockage moderne et d\'exécution des commandes à grande échelle',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que l\'entreposage et la distribution ?',
    overviewParagraphs: [
      'L\'entreposage et la distribution constituent le socle de la gestion moderne de la chaîne d\'approvisionnement : gestion des stocks, préparation de commandes, contrôle qualité, kitting, étiquetage et distribution multicanale pilotés par WMS.',
      'Global Express Logistics dispose d\'un réseau d\'entrepôts stratégiquement situés dans les grands hubs logistiques mondiaux, équipés de zones climatisées, de systèmes de sécurité avancés et d\'architectures évolutives.',
      'Stockage temporaire, gestion de stock à long terme, préparation e-commerce ou logistique tierce partie (3PL) complète : notre division entreposage optimise vos coûts et accélère vos expéditions.',
    ],
    whyChooseTitle: 'Pourquoi externaliser votre entreposage ?',
    whyChooseIntro: 'Confier votre entreposage à Global Express Logistics offre des avantages opérationnels et financiers majeurs :',
    benefits: [
      { icon: 'BarChart3', title: 'Optimisation des stocks', description: 'Visibilité en temps réel, alertes de réapprovisionnement, gestion FIFO/LIFO et inventaires tournants.' },
      { icon: 'Thermometer', title: 'Stockage climatisé', description: 'Zones à température et hygrométrie contrôlées pour produits pharmaceutiques, alimentaires et électroniques.' },
      { icon: 'Shield', title: 'Sécurité de niveau entreprise', description: 'Vidéosurveillance 24/7, contrôle d\'accès, protection incendie et assurance complète des stocks.' },
      { icon: 'Zap', title: 'Exécution rapide', description: 'Préparation assistée par lecture code-barres/RFID permettant un traitement le jour même avec 99,9% de précision.' },
      { icon: 'TrendingUp', title: 'Capacité modulable', description: 'Des surfaces flexibles qui s\'adaptent à la saisonnalité de votre activité : vous ne payez que l\'espace utilisé.' },
      { icon: 'RotateCcw', title: 'Gestion des retours', description: 'Logistique inverse complète : réception, contrôle, remise en stock ou reconditionnement.' },
    ],
    serviceTypesTitle: 'Nos services d\'entreposage',
    serviceTypesIntro: 'Global Express Logistics propose des prestations complètes d\'entreposage et de distribution :',
    serviceTypes: [
      { title: 'Entreposage général', description: 'Stockage flexible sur palettiers ou en masse avec contrats courte ou longue durée dans des sites hautement sécurisés.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Logistique E-Commerce', description: 'Préparation de commandes de bout en bout connectée à vos boutiques en ligne : picking, emballage, expédition et suivi.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Stockage chaîne du froid', description: 'Entrepôts frigorifiques de -25 °C à +25 °C conformes HACCP et GDP avec surveillance continue.', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Cross-Docking', description: 'Transfert direct des marchandises entrantes vers les véhicules sortants pour réduire les temps de stockage et accélérer la distribution.', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Kitting & services à valeur ajoutée', description: 'Assemblage de lots, étiquetage, reconditionnement et contrôle qualité pour préparer vos produits à la vente.', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Entrepôts sous douane', description: 'Stockage sous régime douanier permettant de différer le paiement des droits jusqu\'à la mise en libre pratique.', image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne l\'entreposage chez Global Express Logistics',
    processIntro: 'Nos entrepôts appliquent des procédures rigoureuses et éprouvées :',
    processSteps: [
      { step: 1, title: 'Intégration & configuration', description: 'Analyse de vos références, prévisions de volumes et flux pour concevoir l\'implantation optimale.' },
      { step: 2, title: 'Réception & contrôle', description: 'Réception, vérification d\'intégrité, comptage, étiquetage code-barres et intégration immédiate au WMS.' },
      { step: 3, title: 'Mise en stock', description: 'Rangement par zones selon la rotation, les dimensions et les contraintes climatiques.' },
      { step: 4, title: 'Préparation des commandes', description: 'Traitement automatisé des commandes via API/EDI avec double contrôle code-barres (99,9% de fiabilité).' },
      { step: 5, title: 'Expédition & distribution', description: 'Emballage, affranchissement et remise au transporteur optimal selon la destination et le délai.' },
      { step: 6, title: 'Tableaux de bord & analyses', description: 'Indicateurs détaillés sur les niveaux de stock, la précision et les délais de traitement.' },
    ],
    stats: [
      { value: '185K m²', label: 'Capacité de stockage' },
      { value: '99,9%', label: 'Précision commandes' },
      { value: '50K+', label: 'Commandes / jour' },
      { value: '15+', label: 'Hubs mondiaux' },
    ],
    ctaTitle: 'Optimisez votre chaîne logistique',
    ctaDescription: 'Laissez Global Express Logistics concevoir une stratégie d\'entreposage et de distribution qui réduit vos coûts et accélère vos livraisons.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=600&q=80', alt: 'Entrepôt moderne' },
      { src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=600&q=80', alt: 'Préparation de commandes' },
      { src: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80', alt: 'Stockage chaîne du froid' },
    ],
  },

  // ─── FRET SPÉCIALISÉ ─────────────────────────────────────────────
  {
    slug: 'specialized-cargo',
    title: 'Fret spécialisé',
    tagline: 'Manutention experte pour cargaisons sensibles, hors gabarit et de haute valeur',
    heroImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le fret spécialisé ?',
    overviewParagraphs: [
      'Le fret spécialisé exige une expertise logistique dépassant largement le transport standard : équipements industriels lourds ou hors gabarit, biens de grande valeur, matières dangereuses, produits pharmaceutiques critiques, œuvres d\'art et équipements sensibles.',
      'La division fret spécialisé de Global Express Logistics réunit ingénieurs en logistique de projet, spécialistes certifiés matières dangereuses, experts beaux-arts et spécialistes de la chaîne du froid pharmaceutique.',
      'Des études de faisabilité routière pour pales d\'éoliennes au maintien strict de la chaîne du froid pour produits biologiques vitaux, nos équipes disposent des certifications et équipements adaptés.',
    ],
    whyChooseTitle: 'Pourquoi choisir nos services de fret spécialisé ?',
    whyChooseIntro: 'Lorsque la logistique classique ne suffit plus, nos solutions sur mesure répondent aux exigences les plus strictes :',
    benefits: [
      { icon: 'Shield', title: 'Opérateurs certifiés', description: 'Équipes certifiées IATA DGR, ADR et IMDG pour le transport conforme des matières dangereuses et réglementées.' },
      { icon: 'Ruler', title: 'Ingénierie sur mesure', description: 'Conception de berceaux, cadres et caisses dédiés aux charges hors gabarit ou irrégulières.' },
      { icon: 'Thermometer', title: 'Intégrité chaîne du froid', description: 'Solutions GDP et CEIV Pharma avec enregistreurs de température continus et alertes d\'écart.' },
      { icon: 'Lock', title: 'Transport haute sécurité', description: 'Escortes sécurisées, véhicules blindés/GPS, scellés inviolables et surveillance temps réel pour biens de valeur.' },
      { icon: 'FileCheck', title: 'Conformité réglementaire', description: 'Gestion complète des autorisations, licences, FDS, certificats de conformité et agréments import/export.' },
      { icon: 'Users', title: 'Équipe projet dédiée', description: 'Un chef de projet unique coordonne chaque étape, de l\'étude technique jusqu\'à la livraison finale.' },
    ],
    serviceTypesTitle: 'Nos services de fret spécialisé',
    serviceTypesIntro: 'Global Express Logistics maîtrise de nombreuses catégories de cargaisons critiques :',
    serviceTypes: [
      { title: 'Colis lourds & fret de projet', description: 'Transport de turbines, transformateurs, engins de chantier et structures industrielles avec grues et convois exceptionnels.', image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Pharmaceutique & Santé', description: 'Transport conforme GDP de médicaments, vaccins, essais cliniques et dispositifs médicaux avec piste d\'audit complète.', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Beaux-Arts & Musées', description: 'Manutention gants blancs pour tableaux, sculptures et antiquités : caisses muséales, camions climatisés et assurance dédiée.', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Matières dangereuses (HAZMAT)', description: 'Transport certifié des 9 classes ONU par route, air et mer avec emballages homologués et documentation réglementaire.', image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Logistique Défense & Sécurité', description: 'Acheminement sécurisé d\'équipements sensibles par du personnel habilité selon les protocoles réglementaires stricts.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Automobile & Sport mécanique', description: 'Transport de véhicules de prestige, prototypes et voitures de course en camions fermés à hayon hydraulique.', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le fret spécialisé',
    processIntro: 'Chaque expédition spécialisée suit un protocole rigoureusement planifié :',
    processSteps: [
      { step: 1, title: 'Évaluation technique', description: 'Analyse des dimensions, poids, sensibilité et contraintes réglementaires, suivie d\'une étude de risques.' },
      { step: 2, title: 'Conception de la solution', description: 'Sélection des itinéraires, véhicules ou navires, emballages et plans de secours adaptés.' },
      { step: 3, title: 'Permis & autorisations', description: 'Obtention de toutes les autorisations exceptionnelles, licences et documents de sécurité.' },
      { step: 4, title: 'Emballage & chargement supervisé', description: 'Fabrication de caisses sur mesure et supervision du chargement par nos ingénieurs.' },
      { step: 5, title: 'Transport sous monitoring', description: 'Surveillance continue de la position, température, chocs et inclinaison tout au long du trajet.' },
      { step: 6, title: 'Livraison & positionnement', description: 'Déchargement encadré sur site avec mise en place et dossier de remise complet.' },
    ],
    stats: [
      { value: '10K+', label: 'Projets réalisés' },
      { value: '100%', label: 'Indice de sécurité' },
      { value: '50+', label: 'Certifications' },
      { value: '24/7', label: 'Surveillance' },
    ],
    ctaTitle: 'Vous avez une expédition complexe ?',
    ctaDescription: 'Notre équipe fret spécialisé relève tous les défis. Décrivez votre cargaison et nous concevrons une solution sur mesure.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=600&q=80', alt: 'Manutention de fret spécialisé' },
      { src: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?fm=jpg&fit=crop&w=600&q=80', alt: 'Projet colis lourd' },
      { src: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?fm=jpg&fit=crop&w=600&q=80', alt: 'Logistique pharmaceutique' },
    ],
  },

  // ─── TRANSPORT D'ANIMAUX ─────────────────────────────────────────
  {
    slug: 'animal-delivery',
    title: 'Transport d\'animaux',
    tagline: 'Transport sûr, bienveillant et sans stress pour animaux de compagnie et animaux vivants',
    heroImage: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?fm=jpg&fit=crop&w=2000&q=80',
    overviewTitle: 'Qu\'est-ce que le transport d\'animaux ?',
    overviewParagraphs: [
      'Le transport d\'animaux est un service hautement spécialisé dédié au déplacement sûr, confortable et respectueux des animaux vivants — animaux de compagnie, reproducteurs, espèces zoologiques, chevaux ou animaux de recherche.',
      'Chez Global Express Logistics, notre division spécialisée réunit soigneurs certifiés, conseillers vétérinaires et experts logistiques qui savent que vos animaux ne sont pas de simples colis. Chaque plan privilégie leur bien-être : température optimale, ventilation, hydratation et réduction du stress.',
      'Déménagement international avec votre chien, transfert de bétail ou transport zoologique sous protocole strict : Global Express Logistics respecte intégralement la réglementation IATA LAR, les conventions CITES et les normes sanitaires nationales et internationales.',
    ],
    whyChooseTitle: 'Pourquoi choisir un transport animalier professionnel ?',
    whyChooseIntro: 'Le transport d\'animaux vivants exige savoir-faire, équipements agréés et engagement constant pour leur bien-être :',
    benefits: [
      { icon: 'Heart', title: 'Le bien-être avant tout', description: 'Environnements climatisés, caisses adaptées à l\'espèce, pauses repas/hydratation planifiées et suivi attentionné.' },
      { icon: 'ShieldCheck', title: 'Certifié & conforme', description: 'Agréé IATA LAR et conforme aux conventions CITES et réglementations sanitaires d\'importation/exportation.' },
      { icon: 'Thermometer', title: 'Transit climatisé', description: 'Véhicules et espaces de transit régulés en température et humidité selon les besoins propres à chaque espèce.' },
      { icon: 'Eye', title: 'Suivi en temps réel', description: 'Localisation GPS combinée à des capteurs environnementaux et nouvelles régulières transmises par nos soigneurs.' },
      { icon: 'Users', title: 'Soigneurs qualifiés', description: 'Personnel formé aux premiers secours animaliers, au comportement des espèces et à la gestion du stress.' },
      { icon: 'FileCheck', title: 'Dossier sanitaire complet', description: 'Prise en charge des certificats vétérinaires, contrôles, permis, puces électroniques, vaccins et quarantaines.' },
    ],
    serviceTypesTitle: 'Nos services de transport d\'animaux',
    serviceTypesIntro: 'Global Express Logistics propose des solutions adaptées à chaque espèce, taille et destination :',
    serviceTypes: [
      { title: 'Relocalisation nationale d\'animaux', description: 'Transport porte à porte pour chiens, chats et petits animaux avec caisses homologuées et suivi tout au long du trajet.', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Voyage international d\'animaux', description: 'Prise en charge complète : bilans vétérinaires, permis d\'importation, formalités douanières, vols agréés et gestion des quarantaines.', image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Bétail & animaux d\'élevage', description: 'Bétaillères ventilées avec sols antidérapants, compartiments et abreuvoirs embarqués dans le strict respect du bien-être animal.', image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Espèces exotiques & de zoo', description: 'Enclos sur mesure, gestion documentaire CITES et régulation thermique et hygrométrique calibrée.', image: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Transport équin', description: 'Vans climatisés et capitonnés avec stalles individuelles, palefreniers expérimentés et pauses abreuvement planifiées.', image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?fm=jpg&fit=crop&w=600&q=80' },
      { title: 'Animaux de laboratoire', description: 'Transport conforme BPL en enceintes stériles sous haute biosécurité et traçabilité intégrale.', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?fm=jpg&fit=crop&w=600&q=80' },
    ],
    processTitle: 'Comment fonctionne le transport d\'animaux chez Global Express Logistics',
    processIntro: 'Un protocole fondé sur la sécurité, la conformité et la bienveillance à chaque étape :',
    processSteps: [
      { step: 1, title: 'Consultation & évaluation', description: 'Recueil des informations sur votre animal (espèce, race, âge, santé, tempérament) et choix du trajet le plus adapté.' },
      { step: 2, title: 'Préparation vétérinaire', description: 'Examens pré-voyage, mise à jour vaccinale, certificats sanitaires et vérification de l\'identification par puce.' },
      { step: 3, title: 'Caisse agréée & acclimatation', description: 'Fourniture d\'une caisse conforme IATA adaptée à la taille de l\'animal pour qu\'il s\'y habitue sereinement avant le départ.' },
      { step: 4, title: 'Enlèvement & accueil', description: 'Prise en charge à domicile par un soigneur certifié, contrôle pré-départ, hydratation et repos avant embarquement.' },
      { step: 5, title: 'Soins & suivi en transit', description: 'Repas, eau et contrôles réguliers pendant le voyage avec suivi GPS et nouvelles transmises en direct.' },
      { step: 6, title: 'Arrivée & remise sécurisée', description: 'Gestion des formalités à l\'arrivée et remise à l\'adresse prévue avec l\'ensemble du dossier vétérinaire.' },
    ],
    stats: [
      { value: '25K+', label: 'Animaux transportés' },
      { value: '100%', label: 'Indice de sécurité' },
      { value: '80+', label: 'Pays desservis' },
      { value: '24/7', label: 'Suivi bien-être' },
    ],
    ctaTitle: 'Transportez vos animaux en toute confiance',
    ctaDescription: 'Demandez un devis personnalisé pour le transport de votre animal. Nos spécialistes concevront un voyage sûr et confortable.',
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?fm=jpg&fit=crop&w=600&q=80', alt: 'Promenade des chiens avant transit' },
      { src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?fm=jpg&fit=crop&w=600&q=80', alt: 'Transport de chien Golden Retriever' },
      { src: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?fm=jpg&fit=crop&w=600&q=80', alt: 'Transport équin' },
    ],
  },
];
