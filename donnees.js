const CODEX_DATA = {
    titre: "Terraria",

    // ==========================================
    // 1. PERSONNAGES (Ordre alphabétique)
    // ==========================================
    personnages: [
        // --- 1. Personnages principaux ---
        {
            nom: "Azelion",
            categorie: "Personnages principaux",
            image: "images/persos/Azelion2.jpg",
            age: "450 ans",
            descriptionPhysique: "Apparence humaine, masculin, mesure 1,90m. A des yeux rouges, de longs cheveux noirs et des mains griffues. Il possède des ailes noires semblables à celles des chauves-souris qu'il peut rétracter",
            aptitudes: "Contrôle des ombres et manipule l'energie maléfique",
            infosComplementaires: "Démon des ombres et des ténèbres. Il éprouve de forts sentiments envers Tamara pour qui il a massacré plusieurs membres d'une secte pour la sauver. Bien que Tamara tente de le bannir, il parvient à s'introduire dans sa chambre la nuit du Banquet de la Fraternité et veille silencieusement sur son sommeil malgré le sceau qui l'empêche de la toucher.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "car moi, Azelion, démon des ombres et des ténèbres, veille sur toi" }
        },
        {
            nom: "Celestine (dit Celes)",
            categorie: "Personnages principaux",
            auteur: "Vio",
            image: "images/persos/Celestine.jpg",
            age: "17 ans",
            descriptionPhysique: "Jeune fille humaine d'1,65m. Elle a de longs cheveux blancs et des yeux bleus lumineux. Elle a un tatouage représentant un orque sur le poignet gauche",
            aptitudes: "Elle peut voir et invoquer les esprits, possède le pouvoir de manipuler la glace et la neige. Peut respirer sous l'eau, communiquer avec les créatures aquatiques et manipuler l'eau",
            infosComplementaires: "Fiancée à Dolios (qui emménage dans ses appartements pendant leur expédition au Temple de la Vie), princesse des mers et reine du pays de glace. Elle est également nommée cheffe des armées, de la sécurité et conseillère attitrée du Roi Thayri aux côtés de Galathea. Au retour du Temple de la Vie, elle et Dolios demandent à Thayri de célébrer leur mariage, à Liam et Galathea d'être leurs témoins et à Kael d'être leur garçon d'honneur. Elle porte toujours autour du cou une chaine avec une croix qui lui a été léguée par sa grand mère et porte un anneau offert par Dolios lui conférant le même pouvoir que lui. Possède un dragon blanc (Aether). Sa grand mère, qui l'a pratiquement élevée est décédée.",
            etat: "Vivant"
        },
        {
            nom: "Dolios",
            categorie: "Personnages principaux",
            image: "images/persos/Dolios2.jpg",
            age: "18 ans",
            descriptionPhysique: "Jeune homme d'1,80m, au cheveux bruns courts et yeux marrons. Sous sa forme triton il a une queue de poisson de couleur bleue",
            aptitudes: "Contrôle de l'eau et communique avec les créatures marines.",
            infosComplementaires: "Prince des mers et oceans. Fiancé à Celes, avec qui il emménage dans ses appartements royaux. Il accompagne le groupe dans l'expédition au Temple de la Vie pour protéger Celes et aider Thayri. Au retour, il demande à Thayri d'officier pour leur mariage et à Kael d'être leur garçon d'honneur. Est surnommé « le poisson » par Azelion. Sa mère est morte quand il était enfant. Son passe temps favoris est la peinture.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Je m'appelle Dolios et toi tu dois être Celès" }
        },
        {
            nom: "Galathea",
            categorie: "Personnages principaux",
            auteur: "Brice",
            image: "images/persos/Galathea2.jpg",
            age: "17 ans",
            descriptionPhysique: "Longue chevelure ondulée et violette aux mèches roses et blanches (qu'elle fait couper en un carré élégant pour le Banquet de la Fraternité), yeux verts emeraude, visage délicat et légères tâches de rousseur. Porte sur le cou la marque d'un pentacle représentant une tortue noire, un dragon, un vermillon et un tigre blanc depuis le voyage dans l'esprit de Liam.",
            aptitudes: "Manipulation de la faune et de la flore, métamorphose animale (notamment en Tyrannosaure colossal), invocations de créatures magique, manipulation des racines de bois de fer, guérison animale, création de protections végétales.",
            infosComplementaires: "Parents décédés. Nommée cheffe des armées, de la sécurité et conseillère attitrée du Roi Thayri aux côtés de Celes lors du Banquet de la Fraternité. Galathea entretient une relation amoureuse avec Valtor et attend son premier enfant. Après l'expédition éprouvante au Temple de la Vie (où elle soigne un ptérodactyle blessé et gagne l'escorte des brontosaures), elle décide de rejoindre Valtor à Lymphea pour se ressourcer. Elle débloque sa métamorphose animale à la sortie de l'esprit de Liam grâce au sceau du pentacle.",
            etat: "Vivant"
        },
        {
            nom: "Kael",
            categorie: "Personnages principaux",
            image: "images/persos/Kael.jpg",
            age: "7,5 ans",
            descriptionPhysique: "Petit garçon haut d'à peine 1 mètre aux cheveux blonds. Mince et très agile",
            aptitudes: "Inconnu",
            infosComplementaires: "Terrarien - A été adopté par Liam et Thayri, juste après la bataille contre le Grand Maître, et vit désormais avec eux dans les quartiers de la famille royale. Il fréquente l'Académie de la Cité. Au retour de l'expédition au Temple de la Vie, Liam lui offre le Cœur de Verre (désormais vidé de sa charge principale) comme trésor d'aventure, et Celes et Dolios lui demandent d'être leur garçon d'honneur. Fils d'Arden, mort au combat. Possède une très forte empathie. Intelligent et très débrouillard, n'a pas froid aux yeux... ce qui peut déplaire à Liam ou Thayri.",
            etat: "Vivant"
        },
        {
            nom: "Liam/Timio",
            categorie: "Personnages principaux",
            image: "images/persos/Liam.jpg",
            age: "17 ans",
            descriptionPhysique: "Jeune homme, grand de 1.8m, cheveux blonds. Un peu musclé mais pas gringalet pour autant.",
            aptitudes: "Liam choisi, à son arrivée sur Terraria un objet rare, une pierre magique, une pierre de l'esprit. Celle-ci lui permet de manipuler l'environnement qui l'entoure par la pensée et de jouer avec l'esprit de manière générale. Il appelle cela : Manipulation de la trame. Elle lui permet de manipuler son environnement, les éléments, ouvrir des failles spatiales et même de parler aux animaux. En acceptant sa véritable identité, il découvre qu'il est un altérateur de réalité capable de matérialiser des objets et de remodeler le réel par sa seule volonté. Elle a fusionnée avec lui ce qui permet d'user de ses pouvoirs à volonté et ne peut jamais en être défait.",
            infosComplementaires: "Fait parti du trio d'origine avec Celes et Galathea. Il avait un frère jumeau, Timio, qui est décédé très jeune, lors d'un grave accident à la fête foraine, dont il s'est senti responsable longtemps. A tel point qu'il avait pris l'identité de son frère jumeau Timio en se faisant passer pour lui. Il a fait croire que c'était Liam qui était mort, ne pouvant se remettre de l'avoir perdu. Ce n'est que lors de la récupération du troisième codex, en entrant dans son propre esprit, qu'il comprit que Timio n'était pas mort de sa faute et il reprit alors sa véritable identité : Liam. Officiellement proclamé Roi-Époux aux côtés de Thayri et père adoptif de Kael. En fouillant l'ancien bureau du Grand Maître, il découvre un plan structurel secret révélant une vérité bouleversante sur les fondations de Terraria, puis mène une expédition à bord du Léviathan jusqu'au Temple de la Vie pour s'emparer du Cœur de Verre et ancrer définitivement l'âme de Thayri dans son corps physique.",
            etat: "Vivant"
        },
        {
            nom: "Nyssara",
            categorie: "Personnages principaux",
            image: "images/persos/Nyssara2.jpg",
            age: "17 ans",
            descriptionPhysique: "Humaine, longue chevelure ondulée bleu cyan aux mèches bleu nuit, yeux bleus profonds, teint clair, visage fin et élégant, lèvres rouges.",
            aptitudes: "Manipulation de l'energie astrale et cosmique, création de boucliers et dômes stellaires, invocation du Serpent stellaire et de créatures astrales, divination et visions prémonitoires, utilisation de cartes divinatoires et magiques",
            infosComplementaires: "Née lors de la Convergence Astrale — la nuit où la pleine lune et toutes les constellations majeures brillaient en même temps. Nyssara entretient un lien spirituel avec les astres et les constellations. Hantée par une mystérieuse voix ancienne dans ses rêves, elle accompagne le groupe à bord du Léviathan jusqu'au Temple de la Vie où cette même présence semble la reconnaître dans les profondeurs. Elle reste ensuite à la cité pour enquêter sur son passé et cette entité. Elle porte constamment un collier orné d'une pierre de lune et considère Galathea comme sa soeur de coeur.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Je m’appelle Nyssara. Je suis née lors de la Convergence Astrale" }
        },
        {
            nom: "Tamara",
            categorie: "Personnages principaux",
            image: "images/persos/Tamara2.jpg",
            age: "160 ans",
            descriptionPhysique: "Demi-elfe d'1,60m, avec des cheveux violets et des yeux verts. Elle a des oreilles pointues. Sur son abdomen elle a une brûlure d'un sceau qui lui a été marqué au fer rouge",
            aptitudes: "Roublarde, camouflage, espionnage, crochetage, détection et désamorçage de pièges",
            infosComplementaires: "Née d'un père humain et d'une mère elfe, a été torturée et battue par une secte puis devait être sacrifiée au démon Azélion qui l'a sauvé par amour. Est toujours accompagnée de Vax son corbeau. Son sceau sur l'abdomen chauffe quand Azelion s'approche d'elle, ce qui se produit à nouveau dès la disparition du dôme lors du Banquet de la Fraternité. Pendant longtemps elle n'a eu que Dolios pour ami.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Dans le couloir ils rencontrèrent Tamara" }
        },
        {
            nom: "Thayri",
            categorie: "Personnages principaux",
            image: "images/persos/Thayri.jpg",
            age: "18 ans",
            descriptionPhysique: "Grand, cheveux bruns, belle ossature et relativement bien musclé.",
            aptitudes: "Aptutides non dévoilées à ce jour, on sait cependant que depuis sa fusion avec la cité, il peut ressentir ce qui s'y passe, la manipuler, entrer en phase avec elle et bien d'autres choses (comme accélérer la croissance des récoltes via les veines du Cristal d'Obsidienne). Ses pouvoirs persos ne sont pas encore dévoilés à ce jour.",
            infosComplementaires: "Fils du Grand Maître, il a aidé Liam, Celes et Galathéa à le vaincre. Roi de Terraria, gouvernant avec son Roi-Époux Liam et élevant leur fils adoptif Kael. Grâce au Cœur de Verre récupéré par Liam au Temple de la Vie, son âme est désormais définitivement fusionnée et ancrée dans son corps physique, le libérant de toute dépendance énergétique envers Liam. Il est choisi par Dolios et Celes pour célébrer leur futur mariage.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Thayri, je m'appelle Thayri" }
        },
        {
            nom: "Valtor",
            categorie: "Personnages principaux",
            image: "images/persos/Valtor2.jpg",
            age: "Age inconnu",
            descriptionPhysique: "Cheveux mi-longs vert emeraude, barbe noire épaisse, yeu verts perçants, silhouette athlétique et musculature prononcée. Il privilégie les tenues sombres et élégantes.",
            aptitudes: "maîtrise de la magie ancienne, création de sceaux et de runes ancestrales, manipulation de l'énergie magique, création de barrières de protection, connaissance des rituels et des anciennes incantations.",
            infosComplementaires: "Ancien disciple d'Erydin, Valtor a longtemps été victime d'une malédiction dont il a été libéré grâce à Galathea. Il tient également le refuge animalier de Terraria où il a confié le bestiaire de la cité à Galathea, ainsi que la grande serre qui nourrit la cité. Il entretien désormais une relation amoureuse avec elle et s'apprête à devenir père.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Bonjour je me prénomme Valtor" }
        },

        // --- 2. Personnages secondaires ---
        {
            nom: "Ammout",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Créature divine gigantesque dotée d'une tête de crocodile imposante et de pattes massives.",
            aptitudes: "Dévoreuse d'âmes exécutant les sentences du tribunal d'Anubis",
            infosComplementaires: "Invoquée par Celes lors de sa fusion avec Anubis pour déchiqueter Rhadamanthe après que son cœur s'est révélé plus lourd que la plume de Maât.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Qu’Ammout la dévoreuse d’âmes fasse exécuter la sentence" }
        },
        {
            nom: "Anubis",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortel",
            descriptionPhysique: "Divinité égyptienne de l'au-delà, dont l'ombre à tête de chacal se projette à travers Celes lors de leur fusion.",
            aptitudes: "Pesée des âmes (balance et plume de Maât), jugement des morts et invocation d'Ammout",
            infosComplementaires: "Accepte d'unir temporairement son essence à celle de Celes afin de juger et punir Rhadamanthe qui souillait la fonction de juge des enfers.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "C’est ainsi qu’elle se présenta devant Anubis" }
        },
        {
            nom: "Arden",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Adulte (décédé)",
            descriptionPhysique: "Garde de la cité de Terraria portant une fine chaîne d'acier avec un médaillon autour du cou.",
            aptitudes: "Combat à la garde, courage et abnégation",
            infosComplementaires: "Père de Kael. Il travaillait aux forges inférieures et s'est sacrifié seul face aux machines arachnéennes du Grand Maître pour protéger son fils et ouvrir un passage à Liam. Une maison d'accueil porte désormais son nom : La Demeure d'Arden.",
            etat: "Mort",
            apparition: { chapitre: 7, recherche: "reposait le corps d'un garde de la cité" }
        },
        {
            nom: "Asher",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Asher.jpg",
            age: "500 ans environ",
            descriptionPhysique: "Vampire, habillé d'une tunique toujours noire et sombre",
            aptitudes: "Rapide, hypnotise ses proies, très bon combattant",
            infosComplementaires: "Est le père de Saphira",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "Là où toi et Asher ne risquez pas de la trouver" }
        },
        {
            nom: "Brutus",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Grosse brute semi-humaine très imposante, armée d'un gourdin",
            aptitudes: "Force brute colossale, sensibilité à la lumière vive",
            infosComplementaires: "Gardien habituel de la cité de Terraria. Le trio le croise dès son arrivée dans une grotte souterraine alors qu'il prenait quelques vacances",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "grosse brute épaisse" }
        },
        {
            nom: "Caleb",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Caleb 2.jpg",
            age: "mort à 7 ans",
            descriptionPhysique: "Garçon d’1m20 au cheveux et aux yeux bruns. Il a une apparence transparente de part sa nature.",
            aptitudes: "Télékinésie",
            infosComplementaires: "Est un fantome. À été enlevé sous les yeux de Celes puis tué par un psychopathe déguisé en clown. Très proche de Celes, il apparaît souvent sans qu’elle ne l’invoque pour l’aider.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Doucement, un petit garçon sortit de l’ombre, vêtu d’un short jaune" }
        },
        {
            nom: "Catalina",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une grande beauté résidant au palais de Terraria",
            aptitudes: "Magie des artefacts et de l'esprit",
            infosComplementaires: "L'une des trois mages du palais. Elle fusionne directement la Pierre de l'Esprit dans le front de Liam/Timio avant le départ de sa première quête",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "La troisième femme, du nom de Catalina" }
        },
        {
            nom: "Darch",
            categorie: "Personnages secondaires",
            image: "images/persos/Darch.jpg",
            age: "Age Iconnu",
            descriptionPhysique: "Imposant, grand, décharné, dangereux",
            aptitudes: "Fait peur jusque dans nos rêves",
            infosComplementaires: "C'est le chef des Wendigos, le premier rempart vers le royaume d'Asher",
            etat: "Mort"
        },
        {
            nom: "Erydan",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Homme portant une cape faite de feuilles tressées et un bâton gravé de symboles naturels.",
            aptitudes: "Magie sylvestre, création de voiles d'invisibilité pour dissimuler les voyageurs aux créatures de la nuit",
            infosComplementaires: "Habitant et guide du village de Lymphea. Après que Galathea et Valtor ont sauvé un enfant du village, il accepte de les conduire jusqu'à la clairière sacrée de la nymphe Ortylia.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Mon nom est Erydan" }
        },
        {
            nom: "Erydin",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "images/persos/Erydin.jpg",
            age: "À compléter",
            descriptionPhysique: "De longs cheveux blancs et un bâton magique",
            aptitudes: "À compléter.",
            infosComplementaires: "Mentor de Galathea et Valtor",
            etat: "Vivant"
        },
        {
            nom: "Griffin",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une beauté divine résidant au palais de Terraria",
            aptitudes: "Experte en magie, en survie et en connaissance des secrets de Terraria",
            infosComplementaires: "L'une des trois mages du palais. Elle confie à Galathea le collier en roche de Terraria et plumes de plumards permettant de comprendre la faune et la flore",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Les enfants je vous présente Griffin" }
        },
        {
            nom: "Icy",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Plusieurs siècles",
            descriptionPhysique: "Apparence jeune malgré ses centaines d'années (son corps et son esprit ne vieillissent pas)",
            aptitudes: "Maîtrise du pouvoir de la glace",
            infosComplementaires: "Cheffe des hors-la-loi bannis sur Omega. Assoiffée de vengeance envers Terraria, elle a envoyé ses sbires dérober le Cristal d'Obsidienne et enfermer la cité sous un dôme magique",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "La cheffe de Omega se prénomme Icy" }
        },
        {
            nom: "Iseult",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une grande beauté résidant au palais de Terraria",
            aptitudes: "Spécialiste de la magie de l'âme et de l'esprit",
            infosComplementaires: "L'une des trois mages du palais. Elle remet à Celes le Bracelet de l'Esprit permettant la projection astrale (« Spiritus evasio » / « Spiritus redeo »)",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Voici Iseult" }
        },
        {
            nom: "La Passeuse",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Femme à la peau bleue vêtue d'une longue robe blanche",
            aptitudes: "Gardienne de l'entre-monde et des âmes errantes",
            infosComplementaires: "Rencontrée par Celes lors de sa mort clinique contrôlée. Elle lui révèle que le traçage des runes lui a conféré un lien permanent avec les défunts sans bracelet, et confirme que les âmes errantes peuvent gagner leur libération en participant à la bataille.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Je suis la passeuse, la gardienne de cet endroit" }
        },
        {
            nom: "Le Grand Maître",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Grandmaitre.jpg",
            age: "65 ans",
            descriptionPhysique: "Homme d'âge mûr, légèrement embompoint, toujours très bien habillé et se tient parfaitement droit en permanence",
            aptitudes: "Manipulation de l'esprit, télékinésie",
            infosComplementaires: "Il était le grand chef de la cité depuis des décennies jusqu'à sa chute, provoqué par nos amis terriens et accompagné de son fils Thayri. Est le père de Thayri. A tué son fils Thayri peu de temps avant la bataille de la cité car il avait tout découvert de ses intentions et menaçait ses plans.",
            etat: "Mort",
            apparition: { chapitre: 1, recherche: "longue barbe blanche tout de bleu vêtu" }
        },
        {
            nom: "Leon",
            categorie: "Personnages secondaires",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Homme aux cheveux blonds, vêtu d'une tenue tactique sombre avec un écusson sur l'épaule et armé d'un pistolet muni d'une lampe torche.",
            aptitudes: "Tir de précision, survie en milieu hostile et combat contre les morts-vivants.",
            infosComplementaires: "Survivant issu de l'imaginaire vidéo-ludique de Liam (inspiré de Resident Evil), apparu dans la cathédrale lors de l'épreuve post-apocalyptique de l'esprit de Liam pour aider le trio face aux rôdeurs.",
            etat: "Illusion",
            apparition: { chapitre: 4, recherche: "Je m'appelle Leon" }
        },
        {
            nom: "Les Faucheuses",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelles",
            descriptionPhysique: "Silhouettes sombres et spectrales invisibles aux yeux des vivants",
            aptitudes: "Présage de mort imminente, récolte des âmes",
            infosComplementaires: "Perçues uniquement par Celes dans les couloirs de la cité juste avant l'assaut du Grand Maître, annonçant l'imminence d'un massacre.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Les faucheuses. Ma chérie ce sont des faucheuses" }
        },
        {
            nom: "Les Sorcières du Cercle Noir",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Inconnu",
            descriptionPhysique: "Silhouettes drapées de noir aux capuches basses, aux mains marquées de symboles incandescents et aux yeux brillants d'une lueur violette.",
            aptitudes: "Magie corrosive, tissage de toiles d'énergie sombre bloquant la lumière, incantations collectives",
            infosComplementaires: "Invoquées depuis un portail runique céleste par l'imposteuse Morla. Après la mort de cette dernière, elles sont immobilisées par Celes et livrées aux âmes de leurs propres victimes.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "les sorcières du Cercle Noir prirent forme dans la brume" }
        },
        {
            nom: "Maître Lucan",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Chef cuisinier du palais de Terraria.",
            aptitudes: "Cuisine réconfortante (spécialité : ragoût au bœuf et à la bière rousse)",
            infosComplementaires: "Prépare le premier vrai repas chaud de Kael dans les cuisines du palais après la bataille contre le Grand Maître.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "maître Lucan" }
        },
        {
            nom: "Marina",
            categorie: "Personnages secondaires",
            image: "",
            age: "Décédée",
            descriptionPhysique: "Âme spectrale de l'ancienne reine des mers, grand-mère de Dolios et mère de Triton",
            aptitudes: "Communication depuis l'au-delà via l'anneau familial et l'énergie de médium de Celes",
            infosComplementaires: "Ancienne propriétaire de l'anneau marin transmis de génération en génération. Elle apparaît devant son fils Triton pour lui prouver que Dolios a lui-même offert la bague à Celes par amour.",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Celès, je suis Marina, la mère de Triton" }
        },
        {
            nom: "Méduse (Médusa)",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Gorgone mythologique dont la chevelure est composée de serpents venimeux sifflants et dont le regard pétrifie.",
            aptitudes: "Regard pétrifiant, jets de venin, peau durcie par la magie",
            infosComplementaires: "Invoquée par le Grand Maître dans son atelier pour affronter Galathea. Vaincue et décapitée par Galathea après un combat acharné.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "Devant Galathea, se matérialisa Méduse" }
        },
        {
            nom: "Morla",
            categorie: "Personnages secondaires",
            image: "images/persos/Morla.jpg",
            age: "Âgée",
            descriptionPhysique: "Sorcière âgée aux cheveux blancs et au regard perçant, portant un médaillon orné d'une citrine et un anneau runique",
            aptitudes: "Surveillance et protection magique de la Tour Nuage depuis son portrait enchanté",
            infosComplementaires: "Véritable gardienne de la Tour Nuage, dont l'identité avait été usurpée par une imposteuse. Ancienne alliée de Vanessa Wheeler, la grand-mère de Celes, qui lui avait jadis sauvé la vie. Elle remet le premier fragment du Codex au trio.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "la sorcière nommée Morla" }
        },
        {
            nom: "Naelis",
            categorie: "Personnages secondaires",
            image: "images/persos/Naelis.jpg",
            age: "-9 mois",
            descriptionPhysique: "Garçon de 5 ans cheveux châtains et yeux verts, pieds nus, entouré de lucioles.",
            aptitudes: "Gardien du vestibule du Temple de la Vie (« cœur du premier souffle »), manipulation de la lumière vitale et création de barrières de cristal.",
            infosComplementaires: "Futur enfant de Dolios et Celes. Une entité du Temple de la Vie a pris son apparence lors d’une épreuve : après avoir guidé les héros dans son jardin et leur avoir révélé une vision de leur futur dans une flaque d'eau, elle s’est sacrifiée en libérant toute son énergie vitale pour détruire la horde d'ombres et leur permettre de s’échapper.",
            etat: "pas né",
            apparition: { chapitre: 8, recherche: "Je suis Naelis, cœur du premier souffle" }
        },
        {
            nom: "Nyxara",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Inconnu",
            descriptionPhysique: "Harpie imposante aux ailes sombres marquées de cicatrices",
            aptitudes: "Combat aérien, commandement des harpies",
            infosComplementaires: "Cheffe des vingt-cinq harpies qui répondent à l'appel de Galathea pour défendre la cité, en remerciement d'avoir jadis été épargnées sur la route de la Tour Nuage.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Leur cheffe, Nyxara, atterrit lourdement" }
        },
        {
            nom: "Octavius",
            categorie: "Personnages secondaires",
            image: "",
            age: "Âgé",
            descriptionPhysique: "Petit vieillard habillé de vert, semblant porter une carapace",
            aptitudes: "Parle le langage des coccinelles géantes, grande vivacité malgré son âge",
            infosComplementaires: "Messager fidèle du Grand Maître. Il accueille le trio à la sortie de la grotte sur le dos de sa coccinelle Esibela et sauve Timio d'une chute mortelle",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Je m'appelle Octavius" }
        },
        {
            nom: "Oritel et Marion",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Parents biologiques de Galathea",
            aptitudes: "Défenseurs de Terraria",
            infosComplementaires: "Parents biologiques de Galathea. Marion est retournée sur Terre pour mettre Galathea au monde en sécurité et la confier à des amis proches. Tous deux sont ensuite partis en expédition dans les Terres Oubliées pour combattre les invasions ennemies et ne sont jamais revenus.",
            etat: "Disparus",
            apparition: { chapitre: 2, recherche: "Tes parents se nomment Oritel et Marion" }
        },
        {
            nom: "Ortylia",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "images/persos/Ortylia2.jpg",
            age: "Plus de 600 ans",
            descriptionPhysique: "Ortylia possède une longue chevelure argentée, des yeux dorés lumineux et une peau aux reflets légèrement bleutés. Ses majestueuses ailes translucides scintillent de nuances dorées et violettes. Elle porte une élégante tenue argentée ornée de motifs dorés et de pierres précieuses.",
            aptitudes: "Inconnu",
            infosComplementaires: "Sage, mystérieuse, bienveillante, majestueuse et profondément attachée à son royaume. Fondatrice de Lymphea il y a plus de six siècles, Ortylia est une figure légendaire, respectée comme la mère spirituelle de son peuple.",
            etat: "Vivant"
        },
        {
            nom: "Percy",
            categorie: "Personnages secondaires",
            image: "images/persos/Percy.jpg",
            age: "À compléter",
            descriptionPhysique: "Ressemble à un mort vivant.",
            aptitudes: "Inconnu",
            infosComplementaires: "Gouverne sur le Royaume des glaces avec Sansa, en l'absence de Celes",
            etat: "Mort-Vivant",
            apparition: { chapitre: 3, recherche: "Percy et Sansa resteront ici" }
        },
        {
            nom: "Rhadamanthe",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortel",
            descriptionPhysique: "Guerrier imposant vêtu d'une armure sombre et armé d'une épée",
            aptitudes: "Juge des Enfers inspirant la terreur aux esprits ordinaires, force physique surhumaine, maîtrise de l'épée",
            infosComplementaires: "Invoqué par le Grand Maître pour affronter Celes. Jugé coupable d'impureté par Celes fusionnée avec Anubis, son cœur est dévoré par Ammout.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "Devant elle se dressait Rhadamanthe le juge des enfers" }
        },
        {
            nom: "Sansa",
            categorie: "Personnages secondaires",
            image: "images/persos/Sansa.jpg",
            age: "À compléter",
            descriptionPhysique: "Ressemble à un mort vivant.",
            aptitudes: "inconnu",
            infosComplementaires: "Gouverne sur le Royaume des glaces avec Percy, en l'absence de Celes",
            etat: "Mort-Vivant",
            apparition: { chapitre: 3, recherche: "Percy et Sansa resteront ici" }
        },
        {
            nom: "Saphira",
            categorie: "Personnages secondaires",
            image: "images/persos/Saphira.jpg",
            age: "300 ans",
            descriptionPhysique: "Femme qui en jette, cheveux noirs et longs, visage fin, séduisante mais mortelle",
            aptitudes: "Rapidité, maniement des armes et redoutable au combat",
            infosComplementaires: "Fille d'Asher, elle a maudit le monde de Lymphea",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Elle se nomme Saphira" }
        },
        {
            nom: "Scalia",
            categorie: "Personnages secondaires",
            image: "images/persos/Scalia2.jpg",
            age: "45 ans",
            descriptionPhysique: "Longue chevelure brune et bouclée, yeux verts, visage mature aux traits prononcés. Elle porte une tenue d'aventurière aux couleurs naturelles, une couronne de bois de cerf et une sceptre orné d'un cristal émeraude.",
            aptitudes: "Manipulation de la terre et de la roche, contrôle des minéraux et des cristaux, utilisation d'un sceptre magique.",
            infosComplementaires: "Scalia possède une profonde connexion avec les entrailles de Terraria, elle canalise son energie élémentaire au travers de son sceptre.",
            etat: "Vivant"
        },
        {
            nom: "Thomas",
            categorie: "Personnages secondaires",
            image: "",
            age: "Enfant",
            descriptionPhysique: "Petit garçon fantomatique à l'ombre semi-transparente, enterré sous un grand arbre avec son jouet en bois représentant un cerf et un chasseur.",
            aptitudes: "Communication via la Spirit Box et interaction physique limitée avec l'environnement",
            infosComplementaires: "Esprit rencontré dans la maison hantée de l'esprit de Liam. Victime d'un accident de chasse mortel causé par son père qui a ensuite invoqué un démon à crâne de cerf pour tenter de le ramener à la vie. Il aide le trio à accomplir l'exorcisme avant de trouver la paix.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Au dos de la photo, une écriture tremblante avait inscrit : « Petit Thomas »" }
        },
        {
            nom: "Timio",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Mort à 10 ans",
            descriptionPhysique: "Frère jumeau identique de Liam, portant un pull rayé rouge et bleu le soir de l'accident.",
            aptitudes: "Aucune",
            infosComplementaires: "Frère jumeau de Liam, d'un tempérament plus doux. Le soir où ils ont échangé leurs pulls à la fête foraine pour tromper des harceleurs, la barre de sécurité de leur manège a cédé et il a fait une chute mortelle. Son spectre a hanté l'esprit de Liam jusqu'à ce que ce dernier avoue la vérité et trouve la rédemption.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Timio avait un frère, un frère jumeau, Liam" }
        },
        {
            nom: "Triton",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "A compléter",
            aptitudes: "Vis sous l'eau",
            infosComplementaires: "Est le père de Dolios",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "mon père est Triton, le roi des mers" }
        },
        {
            nom: "Vanessa Wheeler",
            categorie: "Personnages secondaires",
            image: "",
            age: "Décédée",
            descriptionPhysique: "Grand-mère maternelle de Celes, apparue sous forme de brume spectrale",
            aptitudes: "Ancienne voyageuse entre la Terre et Terraria, communication depuis l'au-delà via sa croix",
            infosComplementaires: "Elle a élevé Celes et l'appelait affectueusement « ma petite sirène ». Jadis venue à Terraria au même âge que le trio, elle a sauvé la vie de Morla et œuvré comme conseillère auprès du Grand Maître. Depuis l'au-delà, elle guide Celes dans les moments critiques.",
            etat: "Mort",
            apparition: { chapitre: 2, recherche: "Célestine Wheeler, petite-fille de Vanessa Wheeler" }
        },
        {
            nom: "Zayne",
            categorie: "Personnages secondaires",
            image: "",
            age: "Âge inconnu",
            descriptionPhysique: "Homme aux yeux d'un bleu luminescent, enchaîné sur le trône du palais des glaces",
            aptitudes: "Ancien maître du royaume des glaces et du dragon Aether",
            infosComplementaires: "Condamné et enchaîné pour avoir trahi les habitants de son monde par avidité, perdant ainsi sa femme et son fils. Il demande à Celes de le tuer avec le poignard de glace afin de la désigner comme nouvelle maîtresse des lieux et de le libérer de sa malédiction.",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Je suis le maître des lieux. Mon nom est Zayne" }
        }
    ],

    // ==========================================
    // 2. LIEUX (Ordre alphabétique)
    // ==========================================
    lieux: [
        // --- 1. Lieux principaux ---
        {
            nom: "La cité",
            categorie: "Lieux principaux",
            sousTitre: "La cité principale de Terraria",
            image: "",
            description: "La cité où vivent nos héros, sous le règne du Roi Thayri.",
            details: "La cité est vivante, elle possède un coeur, un moteur qui la maintient en état de fonctionner et est étroitement lié à Thayri depuis qu'il s'est fait aspirer à l'intérieur de celui-ci.",
            apparition: { chapitre: 1, recherche: "Vous êtes à la cité de Terraria" }
        },
        {
            nom: "Domaine d'Asher",
            categorie: "Lieux principaux",
            sousTitre: "Château du vampire Asher",
            image: "",
            description: "Lieu gouverné par Asher et sa fille Saphira, et abritant des vampires.",
            details: "Il y fait sombre et la lune rouge donne à ce lieu une allure ensanglantée."
        },
        {
            nom: "Esprit de Liam",
            categorie: "Lieux principaux",
            sousTitre: "3eme lieu où se cachait un codex. Voyage dans les cauchemars du trio",
            image: "images/lieux/Esprit de Liam.jpg",
            description: "3eme lieu abritant un codex, divisé en trois strates cauchemardesques : un grenier hanté par le clown de Ça, une maison de chasse aux fantômes (Phasmophobia) et une ville post-apocalyptique infestée de rôdeurs menant à une fête foraine abandonnée.",
            details: "Dans un état de faiblesse avancé, malade et évanoui, Liam incite ses amies à pénétrer dans son esprit par le biais de la magie. Tous les 3 doivent alors affronter leurs plus grandes peurs jusqu'à l'aveu final de Liam au pied du grand huit, permettant de récupérer le 3ème Codex et de recevoir les appels à l'aide de Thayri.",
            apparition: { chapitre: 4, recherche: "Votre corps restera ici mais vos esprits rejoindront Timio" }
        },
        {
            nom: "La Tour Nuage",
            categorie: "Lieux principaux",
            sousTitre: "1er lieu où se cachait un codex",
            image: "images/lieux/Tournuage.jpg",
            description: "C'est un chateau volant dans les nuages qui abritent des sorcieres",
            details: "La tour est vivante, elle possède un coeur comme un être humain.",
            apparition: { chapitre: 1, recherche: "se trouve à la Tour Nuage" }
        },
        {
            nom: "Le Cœur de la Cité (Puits central)",
            categorie: "Lieux principaux",
            sousTitre: "Sanctuaire souterrain abritant le noyau énergétique",
            image: "",
            description: "Vaste chambre circulaire d'une blancheur immaculée située tout en bas d'un puits de lumière vertical, sous la salle du trône du Grand Maître.",
            details: "Abrite la sphère d'énergie pure qui alimente la cité (avec laquelle Thayri a fusionné) ainsi que le réceptacle du Cristal d'Obsidienne. C'est ici que se joue l'affrontement final contre le Grand Maître.",
            apparition: { chapitre: 5, recherche: "Il atteignit enfin le bord du puits central" }
        },
        {
            nom: "Le Royaume des Glaces",
            categorie: "Lieux principaux",
            sousTitre: "2eme lieu où se cachait un codex",
            image: "",
            description: "lieu de glace, gouverné par Celes",
            details: "C'est à cet endroit qu'apparaît pour la premiere fois le Dragon blanc aux yeux bleus de Celes",
            apparition: { chapitre: 3, recherche: "au pays de l'hiver éternel" }
        },
        {
            nom: "Le Temple de la Vie",
            categorie: "Lieux principaux",
            sousTitre: "A son centre se trouve le Temple Pyramide protégeant le coeur de verre, qui servira de coeur de substitution pour Thayri",
            image: "images/lieux/Le Temple de la Vie.jpg",
            description: "Lieu sous terre, à de grandes profondeurs abritant une vie disparue depuis des millénaires à la surface : des dinosaures. Un colosse de verre et de métal protège le coeur de verre, qui se trouve dans le temple Pyramide.",
            details: "En récupérant le coeur de verre, l'écosystème tout entier de ce lieu a été... détruit.",
            apparition: { chapitre: 8, recherche: "Bienvenue au centre de la terre" }
        },

        // --- 2. Lieux secondaires ---
        {
            nom: "L'Entre-Monde",
            categorie: "Lieux secondaires",
            sousTitre: "Plan spectral des âmes errantes",
            image: "",
            description: "Monde gris, brumeux et vidé de toute couleur situé entre la vie et la mort, gardé par la Passeuse.",
            details: "C'est là que patientent les âmes décédées avant d'avoir accompli leur but. Celes s'y rend lors d'une mort clinique contrôlée de 15 minutes pour recruter une armée de spectres en leur promettant la libération.",
            apparition: { chapitre: 5, recherche: "Ici tu es dans un entre-monde" }
        },
        {
            nom: "La Couronne d’Obsidienne",
            categorie: "Lieux secondaires",
            sousTitre: "Taverne des marchands et artisans de Terraria",
            image: "",
            description: "Ancienne taverne chaleureuse éclairée par des lanternes suspendues noircies par des années de fumée et de récits partagés.",
            details: "Longtemps étouffée par la peur des patrouilles de la Garde, elle renaît à la veille du Banquet de la Fraternité et accueille la rencontre complice entre Galathea et Nyssara.",
            apparition: { chapitre: 7, recherche: "La taverne de la Couronne d’Obsidienne débordait de vie" }
        },
        {
            nom: "La Demeure d'Arden (Maison de l'Avenir)",
            categorie: "Lieux secondaires",
            sousTitre: "Refuge pour les plus démunis dans les bas quartiers",
            image: "",
            description: "Ancien bureau des Recensements en pierre grise transformé par Liam grâce à la Trame en un bâtiment lumineux et sécurisé destiné à accueillir les enfants et habitants sans ressources.",
            details: "Baptisée ainsi en hommage éternel à Arden, le père de Kael, mort en héros lors de la bataille de la cité.",
            apparition: { chapitre: 7, recherche: "La Demeure d'Arden" }
        },
        {
            nom: "Le Bois Brisé",
            categorie: "Lieux secondaires",
            sousTitre: "Forêt périlleuse menant à la Tour Nuage",
            image: "",
            description: "Forêt semée d'embûches que le trio doit traverser pour atteindre la Tour Nuage.",
            details: "Lieu dangereux où rôdent des manipulateurs d'esprit.",
            apparition: { chapitre: 1, recherche: "traverser le Bois Brisé" }
        },
        {
            nom: "Le Refuge du Bois Enchanté",
            categorie: "Lieux secondaires",
            sousTitre: "Sanctuaire de soin pour les créatures de la forêt",
            image: "",
            description: "Sanctuaire préservé au cœur du Bois Enchanté où des fées guérisseuses veillent jour et nuit sur les animaux et esprits blessés, allongés sur des plateformes de bois clair et de mousse.",
            details: "C'est dans la salle des racines de ce refuge qu'Astro a été maintenu en vie avant d'être guéri par Galathea grâce à la sève du Saule Pleureur.",
            apparition: { chapitre: 7, recherche: "jusqu’au refuge du Bois Enchanté" }
        },
        {
            nom: "Le Saule Pleureur de Lymphea",
            categorie: "Lieux secondaires",
            sousTitre: "Arbre sacré au cœur de la réserve de Lymphea",
            image: "",
            description: "Arbre titanesque aux branches retombant en une pluie de lumière argentée, situé dans une crique sacrée au centre de Lymphea.",
            details: "Sa sève dorée possède le pouvoir unique de guérir n'importe quel maléfice ou maladie. Éveillé par Galathea, dernière héritière des gardiens de Lymphea, il a permis de lever la malédiction de Saphira et de sauver Astro.",
            apparition: { chapitre: 7, recherche: "Le Saule Pleureur se dressait devant eux" }
        },
        {
            nom: "Les Bois Enchantés de Terralia",
            categorie: "Lieux secondaires",
            sousTitre: "Forêt sacrée gouvernée par la reine Scalia",
            image: "",
            description: "Forêt ancienne et vivante peuplée d'arbres luminescents, de fleurs flottantes, de gnomes, d'elfes et de nymphes, dissimulée par une barrière naturelle.",
            details: "Renferme le Sceptre de Lymphea. Valtor y a déclenché un rituel interdit qui corrompait les bois avant d'être purifié par Galathea.",
            apparition: { chapitre: 5, recherche: "tu vas devoir récupérer le sceptre de Lymphea qui se trouve dans les bois enchantés de Terralia" }
        },
        {
            nom: "Les Eaux Interdites",
            categorie: "Lieux secondaires",
            sousTitre: "Territoire maritime périlleux menant au Royaume des Glaces",
            image: "",
            description: "Zone maritime dangereuse peuplée de créatures marines hostiles aux habitants de la terre ferme suite à d'anciennes trahisons.",
            details: "Gouvernées par le roi Triton et surveillées par les sirènes maudites, les Selbries et le Kraken.",
            apparition: { chapitre: 3, recherche: "atteindre les eaux interdites" }
        },
        {
            nom: "Les Terres Noires",
            categorie: "Lieux secondaires",
            sousTitre: "Territoire des pillards menaçant Terraria",
            image: "",
            description: "Contrée hostile d'où proviennent des pillards qui attaquent régulièrement la cité de Terraria.",
            details: "Mentionnées par le Grand Maître comme l'une des menaces extérieures contre lesquelles il protège la cité.",
            apparition: { chapitre: 1, recherche: "pillards des Terres Noires" }
        },
        {
            nom: "Les Terres Oubliées",
            categorie: "Lieux secondaires",
            sousTitre: "Contrée dangereuse où ont disparu les parents de Galathea",
            image: "",
            description: "Région reculée et périlleuse située au-delà des frontières habituelles de Terraria.",
            details: "Oritel et Marion, les parents biologiques de Galathea, y sont partis en expédition pour lutter contre les invasions ennemies et n'en sont jamais revenus.",
            apparition: { chapitre: 2, recherche: "expédition dans les Terres Oubliées" }
        },
        {
            nom: "Lymphea",
            categorie: "Lieux secondaires",
            sousTitre: "Berceau de la nature",
            image: "",
            description: "Lieu gouverné par la nymphe Ortylia et peuplé de créatures de la nature en tout genre.",
            details: "Un saule pleureur sacré est caché au cœur de Lymphea et sa sève dorée accomplit des miracles de guérison."
        },
        {
            nom: "Mont Vesa",
            categorie: "Lieux secondaires",
            sousTitre: "Sommet abritant le Temple de la Vie",
            image: "",
            description: "Montagne massive perçant la mer de nuages au loin de Terraria, couronnée par les structures blanches et dorées du Temple de la Vie.",
            details: "Lieu de pèlerinage paisible en surface, mais dissimulant sous un cadran solaire un escalier en colimaçon menant au monde souterrain du Temple de la Vie.",
            apparition: { chapitre: 8, recherche: "En route pour le mont Vesa" }
        },
        {
            nom: "Omega",
            categorie: "Lieux secondaires",
            sousTitre: "Monde glacial d'exil dirigé par Icy",
            image: "",
            description: "Univers glacial à l'atmosphère rude où un ancêtre du Grand Maître a banni tous les hors-la-loi ayant causé du tort à Terraria.",
            details: "Gouverné par Icy, qui maîtrise la glace. C'est là que le Cristal d'Obsidienne a été emporté.",
            apparition: { chapitre: 1, recherche: "un univers nommé Omega" }
        },
        {
            nom: "The Rocalus",
            categorie: "Lieux secondaires",
            sousTitre: "Taverne et lac situés sur la place centrale de Terraria",
            image: "",
            description: "Petit bar de la place centrale bordant le lac de Rocalus au cœur de Terraria.",
            details: "C'est devant cet établissement que Galathea et Celes ressentent l'onde de choc émise par l'esprit de Timio et voient apparaître une silhouette menaçante dans les nuages au-dessus du lac.",
            apparition: { chapitre: 4, recherche: "elle observa un petit bar nommé The Rocalus" }
        },
        {
            nom: "Tunnel des Wendigos",
            categorie: "Lieux secondaires",
            sousTitre: "Tunnels et grottes souterraines abritant les Wendigos",
            image: "",
            description: "Lieu gouverné par Darch, abritant la colonnies des Wendigos.",
            details: "Ce sont des tunnels où l'on peut s'y perdre, cachant des wendigos capables de vous manger si vous vous y aventurez."
        }
    ],

    // ==========================================
    // 3. FAUNE (Ordre alphabétique)
    // ==========================================
    faune: [
        {
            nom: "Aether",
            description: "Dragon blanc aux yeux bleus de Celes",
            image: "images/faune/Aether.jpg",
            infosComplementaires: "Probablement volé a Kaïba, mais on ne dira rien...",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "un immense dragon blanc aux yeux bleus" }
        },
        {
            nom: "Ailurion",
            description: "Grand félin ailé au pelage clair ou sombre, gardien silencieux des chemins oubliés du Bois Enchanté et de Lymphea.",
            image: "",
            infosComplementaires: "Capable de courir avec une agilité extrême entre les racines et de planer sans bruit dans la brume. Prêté par Scalia puis par Ortylia pour servir de monture à Galathea et Valtor.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "il s’agissait d’un ailurion" }
        },
        {
            nom: "Armée de Zayne (Soldats des glaces, Mammouths et Yétis)",
            description: "Légion ancienne composée de centaines de guerriers à la peau blanche comme la neige et aux cornes de glace, accompagnée de mammouths et de yétis.",
            image: "",
            infosComplementaires: "Endormie dans une grotte gelée du Royaume des Glaces, elle est réveillée par Celes qui gagne son commandement en battant son chef en duel.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "prisonniers de la glace, des centaines de soldats, de mammouths et de yétis" }
        },
        {
            nom: "Armée sylvestre de Terralia (Colossus Sylvae, Thalorim, Dragons-mousses...)",
            description: "Coalition de créatures naturelles et magiques : cerfs titanesques purificateurs, loups d'écorce, panthères d'ombre (menées par une panthère rose), bisons racinaires, faucons solaires, chouettes lunaires, dryades, gardiens-ronciers, Colossus Sylvae et Thalorim.",
            image: "",
            infosComplementaires: "Réunie par Galathea grâce au Sceptre de Lymphea pour défendre la cité contre la légion mécanique du Grand Maître.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Vingt gardiens-ronciers surgirent du sol" }
        },
        {
            nom: "Artax",
            description: "Grand rapace vert de Celes (Thunder Bird)",
            image: "images/faune/Artax.jpg",
            infosComplementaires: "Puissant et rapide, il a choisi Celes dans la salle du trône du palais de Terraria pour l'accompagner dans sa quête",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Il semblerait qu'Artax t'apprécie beaucoup" }
        },
        {
            nom: "Astro",
            description: "Renard à neuf queues au pelage vert emeraude et blanc. Agile, affectueux et loyal, il ne possède aucune aptitude particulière.",
            image: "images/faune/Astro2.jpg",
            infosComplementaires: "Rencontré par Galathea dans le refuge de Valtor (alors appelé Loup Épineux à Crinière Verte dont la famille avait été tuée par des braconniers) puis sauvé de la mort par cette dernière grâce à la sève du saule pleureur de Lymphea. Depuis il est devenu son fidèle compagnon.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Mit navn er Astro" }
        },
        {
            nom: "Azzuria",
            description: "Rapace gigantesque au plumage bleu saphir et aux reflets dorés, parcourus d'éclairs. Rapide comme la foudre, il possède une agilité exceptionnelle et des serres redoutables.",
            image: "images/faune/Azzuria2.jpg",
            infosComplementaires: "Fidèle compagnon de Galathea, Azzuria lui sert de monture aérienne et peut parcourir de grande distances en un temps record. Elle est très gourmande et raffole des cacahuètes et graines de tournesol.",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Azzuria se déplace en furtivité" }
        },
        {
            nom: "Colosse de verre et de métal",
            description: "Gardien titanesque d'une dizaine de fois la taille d'un homme, composé de prismes de verre et d'articulations métalliques traversées de veines lumineuses aux yeux rouge sang.",
            image: "",
            infosComplementaires: "Protecteur millénaire du Cœur de Verre capable de se décomposer en milliers d'éclats pour traverser les portes et de s'auto-régénérer grâce aux cristaux du sanctuaire. Vaincu par l'effondrement de la voûte provoqué par Liam et le golem de glace.",
            etat: "Détruit",
            apparition: { chapitre: 8, recherche: "un géant fait de verre et de métal apparut" }
        },
        {
            nom: "Completer avec le nom des 3 loups",
            description: "Loups",
            image: "",
            infosComplementaires: "Ce sont les loups qui vont permettre à nos héros de se déplacer rapidement par voix terrestre",
            etat: "Vivant"
        },
        {
            nom: "Condor",
            description: "Griffon de Liam (Thunder Bird)",
            image: "images/faune/Condor.jpg",
            infosComplementaires: "Condor est le premier animal de Liam. Il a su devenir ami et en phase avec cet animal alors que Liam déteste la hauteur. Condor a été blessé à l'aile lors d'une mission vers tour nuage, mais Galathea a réalisé un remède pour le soigner.",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Tu as été choisi par Condor" }
        },
        {
            nom: "Corbeaux des ténèbres",
            description: "Nuée de corbeaux surnaturels aux plumes absorbant la lumière et aux yeux brillants.",
            image: "",
            infosComplementaires: "Invoqués par Galathea grâce à son pacte de sang et de silence (« Corvi tenebrarum ») pour repérer et ralentir la horde de rôdeurs.",
            etat: "Vivant",
            apparition: { chapitre: 4, recherche: "Une dizaine de corbeaux surgirent" }
        },
        {
            nom: "Créatures d'ombre du Temple de la Vie",
            description: "Silhouettes basses, nerveuses et fluides à la peau d'ombre luisante, dépourvues de visage et émettant des cliquetis secs.",
            image: "",
            infosComplementaires: "Colonie tapie dans les profondeurs sous le Temple de la Vie. Elles tentent d'encercler Naelis après le vol du Cœur de Verre avant d'être anéanties par son explosion de lumière solaire.",
            etat: "Détruit",
            apparition: { chapitre: 8, recherche: "De petites formes émergèrent des replis noirs" }
        },
        {
            nom: "Créatures maudites de Lymphea (Loups corrompus)",
            description: "Loups gigantesques dont le corps est formé d'écorce, de racines mortes et de fissures incandescentes rouges, aux yeux luisants d'une lueur maléfique.",
            image: "",
            infosComplementaires: "Déformés par la malédiction de Saphira, ils rôdent la nuit à Lymphea et dévorent toute forme de vie. L'ancien grand gardien de Lymphea en faisait partie avant d'être purifié par Galathea et Valtor.",
            etat: "Purifié",
            apparition: { chapitre: 7, recherche: "La créature avait la forme d’un loup immense" }
        },
        {
            nom: "Dinosaures du monde souterrain (Brontosaures, Ptérodactyles, Spinosaure...)",
            description: "Écosystème préhistorique complet vivant sous le Mont Vesa : brontosaures pacifiques, brachiosaures, compsognathus, vélociraptors, spinosaures et ptéranodons géants.",
            image: "",
            infosComplementaires: "Les brontosaures acceptent d'escorter le groupe jusqu'au Temple-Pyramide après que Galathea a soigné un petit ptérodactyle. Après le retrait du Cœur de Verre, la biosphère vire au rouge sang et les carnivores prennent le dessus jusqu'à l'arrivée d'Aether par une faille spatiale.",
            etat: "Vivant",
            apparition: { chapitre: 8, recherche: "Des ptérodactyles, d'une envergure terrifiante" }
        },
        {
            nom: "Dragons des glaces",
            description: "Vingt dragons majestueux originaires des terres gelées",
            image: "",
            infosComplementaires: "Rassemblés spontanément par Aether (le dragon blanc de Celes) pour venir renforcer la défense de la cité.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Il était accompagné d’une vingtaine d’autres dragons" }
        },
        {
            nom: "Esibela",
            description: "Coccinelle géante verte et orange",
            image: "",
            infosComplementaires: "Monture végétarienne d'Octavius, capable de voler sur de longues distances et d'attraper quelqu'un en plein vol",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Esibela est végétarienne" }
        },
        {
            nom: "Fées guérisseuses",
            description: "Petites créatures lumineuses résidant au refuge du Bois Enchanté.",
            image: "",
            infosComplementaires: "Elles veillent jour et nuit sur les créatures blessées de la forêt et ont maintenu Astro en vie jusqu'au retour de Galathea.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Des fées guérisseuses y veillaient jour et nuit" }
        },
        {
            nom: "Kraken",
            description: "Créature marine colossale dotée de tentacules géantes et d'énormes yeux",
            image: "",
            infosComplementaires: "Monture et gardien du roi Triton dans les eaux interdites. Il sauve Timio et Celes de la noyade en les déposant sur le pont du navire.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "elle était devant le Kraken" }
        },
        {
            nom: "Légion de fer et machines arachnéennes",
            description: "Armée mécanique et sombre composée de soldats en armure d'acier organique aux yeux brillants et d'immenses araignées de guerre aux pattes de cristal tranchantes.",
            image: "",
            infosComplementaires: "Invoquée par le Grand Maître depuis des gouffres ouverts dans le sol de la cité grâce au pouvoir du Cristal d'Obsidienne.",
            etat: "Détruit",
            apparition: { chapitre: 5, recherche: "des machines de guerre arachnéennes, aux pattes de cristal tranchantes" }
        },
        {
            nom: "Léviathans et créatures marines de Triton",
            description: "Armée aquatique comprenant 5 krakens, 20 léviathans et une centaine de créatures marines.",
            image: "",
            infosComplementaires: "Confiée par le roi Triton à Celes pour protéger Dolios, ses amis et le port de la cité.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "surgir à la surface 5 krakens, 20 léviathans et une centaine de créatures marines" }
        },
        {
            nom: "Selbrie",
            description: "Entité marine féroce mi-homme, mi-pieuvre qui commande les sirènes",
            image: "",
            infosComplementaires: "Son cri strident est capable de faire perdre l'audition, mais peut être neutralisé pendant une dizaine de minutes à l'aide d'un micro parabolique.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "C'est un Selbrie" }
        },
        {
            nom: "Serpent stellaire",
            description: "Immense serpent translucide fait de lumière astrale et d'écailles scintillantes semblable à une constellation vivante.",
            image: "",
            infosComplementaires: "Invoqué par Nyssara lors de la traversée de la jungle souterraine du Temple de la Vie pour détourner l'attention des prédateurs ailés attaquant les brontosaures.",
            etat: "Illusion",
            apparition: { chapitre: 8, recherche: "et invoqua le Serpent stellaire" }
        },
        {
            nom: "Sirènes maudites",
            description: "Créatures marines vivant en banc dans les eaux interdites",
            image: "images/histoire/Sirenes.jpg",
            infosComplementaires: "Leur chant mélodieux et sensuel envoûte les hommes pour les attirer au fond de l'eau et les noyer.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "dans le domaine des sirènes maudites" }
        },
        {
            nom: "Vax",
            description: "Animal de compagnie",
            image: "images/faune/Vax.jpg",
            age: "3 ans",
            infosComplementaires: "Corbeau noir, veille et protège Tamara dans l'ombre",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Dès qu’elle referma la porte, un corbeau entra par la fenêtre" }
        },
        {
            nom: "Willy",
            description: "Orque des eaux interdites",
            image: "",
            infosComplementaires: "Ami fidèle du prince Dolios. Il prévient Timio de l'embuscade des sirènes par télépathie, le sauve de la noyade et reçoit l'ordre du roi Triton d'escorter le navire du trio.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "je laisse Willy l'orque avec vous" }
        }
    ],

    // ==========================================
    // 4. OBJETS & ARTEFACTS (Ordre alphabétique)
    // ==========================================
    objets: [
        {
            nom: "Anneau de Triton",
            categorie: "Relique",
            image: "",
            description: "Anneau familial ayant appartenu à Marina, la grand-mère de Dolios, et transmis de génération en génération chez les souverains des mers.",
            infosComplementaires: "Confié par Dolios à Celes sur sa chaîne pour prouver au peuple de la mer qu'elle est sous sa protection et lui permettre d'invoquer l'esprit de Marina.",
            apparition: { chapitre: 3, recherche: "Dolios sortit un anneau de sa poche" }
        },
        {
            nom: "Armes du trio (Palais de Terraria)",
            categorie: "Équipement",
            image: "",
            description: "Armes choisies dans l'armurerie du palais avant la première mission : deux pointes serties de rubis verts reliées par une fine chaîne pour Timio, une arbalète pour Galathea et une dague pour Celes.",
            infosComplementaires: "Les pointes de Timio se portent discrètement au bas du dos grâce à un harnais.",
            apparition: { chapitre: 1, recherche: "s'équipa d'une dague en attendant ses amis" }
        },
        {
            nom: "Balance d'Anubis et Plume de Maât",
            categorie: "Relique",
            image: "",
            description: "Balance divine matérialisée en lévitation par Celes lors de sa fusion avec Anubis, accompagnée de la plume de la déesse Maât.",
            infosComplementaires: "Sert à peser le cœur des condamnés. Le cœur impur de Rhadamanthe s'étant révélé plus lourd que la plume, il a été livré à Ammout.",
            apparition: { chapitre: 5, recherche: "Elle fit apparaître la balance d’Anubis devant elle" }
        },
        {
            nom: "Bateau des pirates maudits",
            categorie: "Équipement",
            image: "",
            description: "Navire affrété par le Grand Maître pour traverser les eaux interdites jusqu'au pays de l'hiver éternel.",
            infosComplementaires: "Son équipage est composé de pirates maudits après avoir volé un trésor : plus morts que vivants, ils n'ont plus d'ADN et peuvent franchir le dôme, mais ne peuvent jamais poser le pied sur la terre ferme.",
            apparition: { chapitre: 3, recherche: "Votre équipage sera constitué de pauvres pirates maudits" }
        },
        {
            nom: "Bestiaire de la cité",
            categorie: "Grimoire",
            image: "",
            description: "Manuscrit ancien répertoriant toutes les créatures de Terraria, leurs fiches descriptives et les remèdes permettant de les soigner.",
            infosComplementaires: "Rédigé dans une langue ancestrale proche du sanskrit que seul le collier de Galathea permet de déchiffrer. Confié par Valtor, il a permis de concocter la potion de guérison pour l'aile de Condor.",
            apparition: { chapitre: 2, recherche: "Dans ma bibliothèque se trouve un bestiaire" }
        },
        {
            nom: "Boussoles et télescope astraux de Nyssara",
            categorie: "Objet magique",
            image: "",
            description: "Boussoles flottantes aux aiguilles lumineuses s'alignant sur les constellations, accompagnées d'un télescope de verre astral matérialisé dans l'espace.",
            infosComplementaires: "Permettent à Nyssara de naviguer dans les courants aériens même en plein jour à bord du Léviathan et de détecter les anomalies énergétiques.",
            apparition: { chapitre: 8, recherche: "plusieurs boussoles astrales flottaient dans l’air" }
        },
        {
            nom: "Bracelet de l'Esprit",
            categorie: "Objet magique",
            image: "",
            description: "Bracelet orné d'une pierre lumineuse remis à Celes par Iseult.",
            infosComplementaires: "Permet à son porteur de projeter son esprit hors de son corps via la formule « Spiritus evasio » et de revenir via « Spiritus redeo ». La pierre s'éteint tant que le corps reste inerte. Son port a blanchi les cheveux de Celes.",
            apparition: { chapitre: 1, recherche: "Voici maintenant le Bracelet de l'Esprit" }
        },
        {
            nom: "Bracelet holographique",
            categorie: "Objet magique",
            image: "",
            description: "Bracelet de communication remis à Galathea par Valtor.",
            infosComplementaires: "En appuyant sur une zone précise du bracelet, le visage de Valtor apparaît en hologramme pour communiquer à distance à travers Terraria.",
            apparition: { chapitre: 2, recherche: "Valtor lui donna alors un bracelet holographique" }
        },
        {
            nom: "Carte de Terraria",
            categorie: "Objet magique",
            image: "",
            description: "Carte ancienne en bois bordée d'inscriptions méconnues, sertie de rubis.",
            infosComplementaires: "Trouvée dans un coffre de la cabane en Bretagne par Timio, elle a ouvert le portail vers Terraria. Une version géante dans la bibliothèque du Grand Maître évolue en temps réel selon l'avancée de l'armée de l'Ombre.",
            apparition: { chapitre: 0, recherche: "Une sorte de carte en bois" }
        },
        {
            nom: "Cartes Astrales de Nyssara",
            categorie: "Objet magique",
            image: "",
            description: "Jeu de cartes divinatoires en bois gravé de symboles de constellations utilisé par Nyssara sous la lumière de la pleine lune.",
            infosComplementaires: "Au terme du Banquet de la Fraternité, un tirage révèle une silhouette brisée traversée par une ombre noire, annonçant le retour d'une menace tapie dans l'obscurité.",
            apparition: { chapitre: 7, recherche: "où reposait un jeu de cartes astrales" }
        },
        {
            nom: "Codex (4 fragments)",
            categorie: "Objet magique",
            image: "",
            description: "Livre ancien aux pages dorées et ornées d'or, divisé en quatre fragments dissimulés à travers Terraria.",
            infosComplementaires: "Renferme des incantations de magie blanche que seul le Grand Maître peut déchiffrer pour affaiblir le dôme magique. Le 1er fragment a été récupéré à la Tour Nuage auprès de Morla, le 2e au Royaume des Glaces et le 3e matérialisé directement par la volonté de Liam dans son propre esprit.",
            apparition: { chapitre: 1, recherche: "récupérer 4 fragments d'un codex" }
        },
        {
            nom: "Cœur de Verre",
            categorie: "Relique",
            image: "",
            description: "Structure géométrique complexe et translucide parcourue de filaments d'or liquide battant comme un cœur organique.",
            infosComplementaires: "Artefact millénaire régulant l'écosystème souterrain du Temple de la Vie. Récupéré par Liam pour ancrer définitivement l'âme de Thayri dans son corps physique, il est ensuite offert comme souvenir d'aventure à Kael une fois vidé de sa charge principale.",
            apparition: { chapitre: 8, recherche: "se trouvait le Cœur de Verre" }
        },
        {
            nom: "Collier de la faune et de la flore",
            categorie: "Objet magique",
            image: "",
            description: "Collier façonné à partir de la roche de Terraria et orné de plumes de plumards, remis à Galathea par Griffin.",
            infosComplementaires: "Permet à celle qui le porte de comprendre et parler le langage des animaux et des plantes, ainsi que de déchiffrer des langues anciennes liées à la nature.",
            apparition: { chapitre: 1, recherche: "un collier fabriqué à partir de la roche de Terraria" }
        },
        {
            nom: "Colliers de Lymphea",
            categorie: "Objet magique",
            image: "",
            description: "Trois colliers ornés du symbole de Lymphea sur lesquels sont gravés les noms de Galathea, Liam et Celes.",
            infosComplementaires: "Offerts par la nymphe Ortylia à Galathea et Valtor en signe de reconnaissance et d'hospitalité éternelle après la libération de Lymphea.",
            apparition: { chapitre: 7, recherche: "Elle offrit trois colliers avec le symbole de Limphea" }
        },
        {
            nom: "Conque marine de Celes",
            categorie: "Objet",
            image: "",
            description: "Magnifique coquillage vide ramassé par Celes au fond de l'océan lors de sa visite au palais du roi Triton.",
            infosComplementaires: "Offerte au petit Kael à son retour à la cité pour qu'il puisse écouter le murmure de l'océan en la portant à son oreille.",
            apparition: { chapitre: 7, recherche: "Celes remarqua une magnifique conque vide" }
        },
        {
            nom: "Cristal d'Obsidienne",
            categorie: "Relique",
            image: "",
            description: "Cristal énergétique constituant le cœur même de la cité de Terraria.",
            infosComplementaires: "Alimente les portails entre mondes ainsi que les systèmes de défense, d'armement et les boucliers de la cité. Dérobé par les sbires d'Icy.",
            apparition: { chapitre: 1, recherche: "Le Cristal d'Obsidienne qui donne l'énergie" }
        },
        {
            nom: "Croix de Vanessa Wheeler",
            categorie: "Relique",
            image: "",
            description: "Chaîne ornée d'une croix léguée à Celes par sa grand-mère Vanessa Wheeler.",
            infosComplementaires: "Sert d'ancrage spirituel permettant à Celes d'entendre la voix de sa grand-mère depuis l'au-delà lorsqu'elle la porte.",
            apparition: { chapitre: 2, recherche: "La croix qu'elle ne quittait jamais se mit à luire" }
        },
        {
            nom: "Dague de Liam",
            categorie: "Équipement",
            image: "",
            description: "Dague portée par Liam à sa ceinture",
            infosComplementaires: "Saisie par la forme spectrale de Thayri lors de l'affrontement final pour transpercer le cœur de son père le Grand Maître et servir de conducteur à l'énergie purificatrice du moteur de la cité.",
            apparition: { chapitre: 5, recherche: "il saisit la dague que Liam portait à sa ceinture" }
        },
        {
            nom: "Écharpe du Grand Maître",
            categorie: "Objet",
            image: "",
            description: "Écharpe personnelle récupérée par Tamara dans l'ancien atelier du Grand Maître.",
            infosComplementaires: "Utilisée comme lien matériel au centre d'un cercle runique arrosé de sang et d'herbes pour accomplir le rituel de bannissement et détruire l'esprit vengeur du Grand Maître.",
            apparition: { chapitre: 7, recherche: "Elle prit une écharpe qui lui appartenait" }
        },
        {
            nom: "Élixir aux roses de Lymphea",
            categorie: "Potion",
            image: "",
            description: "Liquide rose éclatant conservé dans une petite fiole gravée de motifs floraux.",
            infosComplementaires: "Utilisé par Galathea dans le Tombeau du Cœur de Verre pour réchauffer le cœur de Celes et restaurer son énergie après sa tempête de neige.",
            apparition: { chapitre: 8, recherche: "C'est un élixir distillé à partir des roses de Limphea" }
        },
        {
            nom: "Encre d'Ingaoué",
            categorie: "Objet magique",
            image: "",
            description: "Liquide légèrement brillant qui tournoie de lui-même, conservé dans la salle des artefacts du palais.",
            infosComplementaires: "Trempée au contact du Cristal d'Obsidienne, elle offre une protection accrue contre les blessures physiques, accélère la récupération contre la fatigue et la faim et peut parfois éviter la mort.",
            apparition: { chapitre: 1, recherche: "C'est l'encre d'Ingaoué" }
        },
        {
            nom: "Étoile de Réconfort",
            categorie: "Objet magique",
            image: "",
            description: "Petit cristal translucide de la taille d'une bille forgé par Liam à partir de la vapeur d'eau condensée et de l'énergie de la Trame.",
            infosComplementaires: "Offert à Kael pour chasser la peur du noir. Serré dans la main de l'enfant, le cristal a servi de phare lumineux dans l'inconscient de Celes pour l'aider à sortir de sa catatonie.",
            apparition: { chapitre: 7, recherche: "C'est une Étoile de Réconfort, Kael" }
        },
        {
            nom: "Fleur lumineuse de Lymphea",
            categorie: "Objet magique",
            image: "",
            description: "Fleur rare aux pétales blancs bordés de vert émeraude diffusant une douce lueur émeraude.",
            infosComplementaires: "Cueillie par Galathea dans un jardin suspendu de Terraria et offerte à Kael dans les cuisines royales. Sensible aux cœurs purs, elle ne fane jamais et lui rappelle que quelqu'un veille toujours sur lui.",
            apparition: { chapitre: 7, recherche: "Elle réagit aux cœurs sensibles, répondit doucement Galathea" }
        },
        {
            nom: "Fruits de l'arbre de Naelis",
            categorie: "Objet magique",
            image: "",
            description: "Fruits poussés sur l'arbuste entretenu avec patience par les cinq héros dans le jardin de Naelis.",
            infosComplementaires: "Offerts en récompense pour avoir compris que la vie demande soin et patience ; ils confèrent vigueur, force et santé (bien qu'un compsognathus en ait chapardé un dans le sac de Dolios).",
            apparition: { chapitre: 8, recherche: "ces fruits vous apporteront vigueur,force et santé" }
        },
        {
            nom: "Graines anciennes du Bois Enchanté",
            categorie: "Objet magique",
            image: "",
            description: "Petite bourse de cuir contenant des graines issues des profondeurs du Bois Enchanté, confiée à Galathea par Scalia.",
            infosComplementaires: "Permettent de se reconnecter à la nature originelle si la terre de Lymphea devient instable.",
            apparition: { chapitre: 7, recherche: "Ces graines sont anciennes" }
        },
        {
            nom: "Le Léviathan",
            categorie: "Équipement",
            image: "",
            description: "Majestueux navire volant d'une époque oubliée aux lignes aérodynamiques, conçu en bois précieux, voiles cristallines et cristal d'obsidienne.",
            infosComplementaires: "Remis en état en secret par les équipes de Thayri après l'ouverture du dôme et alimenté par un fragment du Cristal d'Obsidienne pulsant au centre du pont. Permet au groupe de rejoindre le Mont Vesa par les airs.",
            apparition: { chapitre: 8, recherche: "le Léviathan descendit des hauteurs du palais" }
        },
        {
            nom: "Pendentif d'essence de Valtor",
            categorie: "Objet magique",
            image: "",
            description: "Petit bijou dissimulé dans le chignon de Galathea, renfermant une essence confiée par Valtor lors de sa visite dans sa serre.",
            infosComplementaires: "Permet d'allumer un feu par simple friction au contact du bois, même lorsque celui-ci est humide.",
            apparition: { chapitre: 3, recherche: "Utilise mon pendentif qui se trouve dans mon chignon" }
        },
        {
            nom: "Pendentif-pentacle des quatre bêtes sacrées",
            categorie: "Relique",
            image: "",
            description: "Pendentif en forme de pentacle découvert autour d'un crucifix dans la cave de l'épreuve mentale de Liam.",
            infosComplementaires: "En le passant autour de son cou, le pentacle s'est gravé sur la peau de Galathea avec les symboles d'une tortue noire, d'un dragon, d'un vermillon et d'un tigre blanc, lui conférant le pouvoir de métamorphose animale.",
            apparition: { chapitre: 4, recherche: "un pendentif en forme de pentacle qui était autour du crucifix" }
        },
        {
            nom: "Pierre de l'Esprit",
            categorie: "Objet magique",
            image: "",
            description: "Petite pierre brillante pas plus grande qu'une noisette remise à Timio/Liam par Catalina.",
            infosComplementaires: "Fusionnée directement dans le front de Timio. Elle permet de percevoir et de contrôler son environnement et les esprits (« Manipulation de la trame »).",
            apparition: { chapitre: 1, recherche: "La Pierre de l'Esprit, dit-elle" }
        },
        {
            nom: "Plan structurel secret de Terraria",
            categorie: "Grimoire",
            image: "",
            description: "Dossier ancien annoté par le premier fondateur, découvert par Liam dans une double paroi de l'ancien bureau du Grand Maître.",
            infosComplementaires: "Révèle une vérité bouleversante sur les véritables fondations de Terraria et la raison même de son existence. Liam décide de garder cette découverte secrète le temps de sauver Thayri.",
            apparition: { chapitre: 8, recherche: "C'était un plan structurel de Terraria, annoté par le premier fondateur" }
        },
        {
            nom: "Poignard de glace",
            categorie: "Relique",
            image: "",
            description: "Dague forgée dans une glace magique, conservée dans le coffre de la salle du trône du palais des glaces aux côtés du deuxième fragment du Codex.",
            infosComplementaires: "Seule arme capable de tuer le maître des glaces pour le libérer de sa malédiction et transmettre le titre ainsi que les pouvoirs du royaume à celui qui porte le coup.",
            apparition: { chapitre: 3, recherche: "un poignard de glace" }
        },
        {
            nom: "Potion de projection astrale de Dolios",
            categorie: "Potion",
            image: "",
            description: "Breuvage fumant préparé en urgence par Dolios dans deux verres pour Celes et Galathea.",
            infosComplementaires: "Plonge le corps physique dans un sommeil profond tout en projetant l'esprit des buveuses directement dans l'esprit tourmenté de Liam.",
            apparition: { chapitre: 4, recherche: "Dolios revint avec deux verres fumants" }
        },
        {
            nom: "Registre des Règlements de la Cité",
            categorie: "Grimoire",
            image: "",
            description: "Épais grimoire relié de cuir sombre retrouvé par Liam dans les décombres du bureau du Grand Maître, consignant des siècles de lois discriminatoires, de taxes sur la pauvreté et de saisies.",
            infosComplementaires: "Lors du discours d'ouverture du Banquet de la Fraternité, Liam le réduit en cendres par combustion moléculaire devant le peuple assemblé, marquant la fin définitive de l'oppression.",
            apparition: { chapitre: 7, recherche: "le registre des Règlements de la Cité" }
        },
        {
            nom: "Remède pour Condor",
            categorie: "Potion",
            image: "",
            description: "Potion de guérison concoctée par Galathea et Valtor à partir d'une plume de Kuruku, de trois baies de Nymphus et d'eau sacrée de la vallée.",
            infosComplementaires: "Permet de soigner l'aile blessée de Condor suite à l'attaque de la Harpie près de la Tour Nuage.",
            apparition: { chapitre: 3, recherche: "concevoir le remède qui permettra de guérir Condor" }
        },
        {
            nom: "Rubis d'alerte",
            categorie: "Objet magique",
            image: "",
            description: "Pierres précieuses confiées au trio par le Grand Maître avant leur départ pour la Tour Nuage.",
            infosComplementaires: "Elles luisent automatiquement lorsque des ennemis approchent.",
            apparition: { chapitre: 1, recherche: "je vous fournis des rubis qui luiront" }
        },
        {
            nom: "Sceptre de glace",
            categorie: "Relique",
            image: "",
            description: "Magnifique sceptre lumineux découvert par Celes dans un coffre gelé du salon du palais des glaces.",
            infosComplementaires: "Gèle quiconque le touche sans être reconnu comme maître des lieux (à l'exception des hommes sur lesquels le château n'agit pas). Une fois devenue maîtresse du royaume, Celes l'utilise pour briser la glace emprisonnant Galathea.",
            apparition: { chapitre: 3, recherche: "un magnifique sceptre de glace" }
        },
        {
            nom: "Sceptre de Lymphea",
            categorie: "Relique",
            image: "",
            description: "Sceptre ancien en bois noir et ivoire incrusté d'un cristal vert vibrant, détenu à l'origine par la reine Scalia.",
            infosComplementaires: "Après la purification de Valtor, le sceptre choisit Galathea et devient vivant, parcouru de veines d'or végétales et de feuilles translucides. Il lui permet d'appeler et d'unir toute la faune et la flore de Terraria.",
            apparition: { chapitre: 5, recherche: "tu vas devoir récupérer le sceptre de Lymphea" }
        },
        {
            nom: "Sève du Saule Pleureur",
            categorie: "Potion",
            image: "",
            description: "Liquide d'or végétal lumineux recueilli au pied du Saule Pleureur sacré de Lymphea dans un flacon confié par Ortylia.",
            infosComplementaires: "Possède le pouvoir de guérir n'importe quel maléfice ou maladie. Mélangée à l'eau d'une coupe de roses sacrées par Galathea, elle a sauvé Astro d'une mort certaine.",
            apparition: { chapitre: 7, recherche: "Un petit ruisseau d’or végétal coula" }
        }
    ],

    // ==========================================
    // 5. GALERIE
    // ==========================================
    galerie: [
        "images/galerie/Scene1.jpg",
        "images/galerie/Scene2.jpg",
        "images/galerie/Scene3.jpg",
        "images/galerie/Scene4.jpg",
        "images/galerie/Scene5.jpg",
        "images/galerie/Scene6.jpg",
        "images/galerie/Scene7.png",
        "images/galerie/Scene8.png",
        "images/galerie/Scene9.png",
        "images/galerie/Scene10.png",
        "images/galerie/Scene11.png",
        "images/galerie/Scene13.png",
        "images/galerie/Scene14.png",
        "images/galerie/Scene15.jpg",
        "images/galerie/Scene16.jpeg",
        "images/galerie/Scene17.jpeg",
        "images/galerie/Scene18.png",
        "images/galerie/Scene19.png",
        "images/galerie/Scene20.png",
        "images/galerie/Scene21.png",
        "images/galerie/Scene22.png",
        "images/galerie/Scene23.mp4",
        "images/galerie/Scène24.jpg",
        "images/galerie/Scene25.jpg",
        "images/galerie/Scene26.jpg",
        "images/galerie/Scene27.jpg",
        "images/galerie/Scene29.png",
        "images/galerie/Scene30.jpg",
        "images/galerie/Scene31.jpg",
        "images/galerie/Scene32.png",
        "images/galerie/Scene33.png",
        "images/galerie/Scene34.jpg"
    ]
};const CODEX_DATA = {
    titre: "Terraria",

    // ==========================================
    // 1. PERSONNAGES (Ordre alphabétique)
    // ==========================================
    personnages: [
        // --- 1. Personnages principaux ---
        {
            nom: "Azelion",
            categorie: "Personnages principaux",
            image: "images/persos/Azelion2.jpg",
            age: "450 ans",
            descriptionPhysique: "Apparence humaine, masculin, mesure 1,90m. A des yeux rouges, de longs cheveux noirs et des mains griffues. Il possède des ailes noires semblables à celles des chauves-souris qu'il peut rétracter",
            aptitudes: "Contrôle des ombres et manipule l'energie maléfique",
            infosComplementaires: "Démon des ombres et des ténèbres. Il éprouve de forts sentiments envers Tamara pour qui il a massacré plusieurs membres d'une secte pour la sauver. Bien que Tamara tente de le bannir, il parvient à s'introduire dans sa chambre la nuit du Banquet de la Fraternité et veille silencieusement sur son sommeil malgré le sceau qui l'empêche de la toucher.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "car moi, Azelion, démon des ombres et des ténèbres, veille sur toi" }
        },
        {
            nom: "Celestine (dit Celes)",
            categorie: "Personnages principaux",
            auteur: "Vio",
            image: "images/persos/Celestine.jpg",
            age: "17 ans",
            descriptionPhysique: "Jeune fille humaine d'1,65m. Elle a de longs cheveux blancs et des yeux bleus lumineux. Elle a un tatouage représentant un orque sur le poignet gauche",
            aptitudes: "Elle peut voir et invoquer les esprits, possède le pouvoir de manipuler la glace et la neige. Peut respirer sous l'eau, communiquer avec les créatures aquatiques et manipuler l'eau",
            infosComplementaires: "Fiancée à Dolios (qui l'a demandée en mariage au bord de la mer à la veille du banquet), princesse des mers et reine du pays de glace. Elle est également nommée cheffe des armées, de la sécurité et conseillère attitrée du Roi Thayri aux côtés de Galathea. Elle porte toujours autour du cou une chaine avec une croix qui lui a été léguée par sa grand mère et porte un anneau offert par Dolios lui conférant le même pouvoir que lui. Possède un dragon. Sa grand mère, qui l'a pratiquement élevée est décédée",
            etat: "Vivant"
        },
        {
            nom: "Dolios",
            categorie: "Personnages principaux",
            image: "images/persos/Dolios2.jpg",
            age: "18 ans",
            descriptionPhysique: "Jeune homme d'1,80m, au cheveux bruns courts et yeux marrons. Sous sa forme triton il a une queue de poisson de couleur bleue",
            aptitudes: "Contrôle de l'eau et communique avec les créatures marines.",
            infosComplementaires: "Prince des mers et oceans. Fiancé à Celes après l'avoir demandée en mariage au bord de la mer. Est surnommé « le poisson » par Azelion. Sa mère est morte quand il était enfant. Son passe temps favoris est la peinture.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Je m'appelle Dolios et toi tu dois être Celès" }
        },
        {
            nom: "Galathea",
            categorie: "Personnages principaux",
            auteur: "Brice",
            image: "images/persos/Galathea2.jpg",
            age: "17 ans",
            descriptionPhysique: "Longue chevelure ondulée et violette aux mèches roses et blanches (qu'elle fait couper en un carré élégant pour le Banquet de la Fraternité), yeux verts emeraude, visage délicat et légères tâches de rousseur. Porte sur le cou la marque d'un pentacle représentant une tortue noire, un dragon, un vermillon et un tigre blanc depuis le voyage dans l'esprit de Liam.",
            aptitudes: "Manipulation de la faune et de la flore, métamorphose animale, invocations de créatures magique, manipulation des racines de bois de fer, guérison animale, création de protections végétales.",
            infosComplementaires: "Parents décédés. Nommée cheffe des armées, de la sécurité et conseillère attitrée du Roi Thayri aux côtés de Celes lors du Banquet de la Fraternité. Galathea entretient une relation amoureuse avec Valtor et attend son premier enfant. Elle débloque sa métamorphose animale à la sortie de l'esprit de Liam grâce au sceau du pentacle.",
            etat: "Vivant"
        },
        {
            nom: "Kael",
            categorie: "Personnages principaux",
            image: "images/persos/Kael.jpg",
            age: "7,5 ans",
            descriptionPhysique: "Petit garçon haut d'à peine 1 mètre aux cheveux blonds. Mince et très agile",
            aptitudes: "Inconnu",
            infosComplementaires: "Terrarien - A été adopté par Liam et Thayri, juste après la bataille contre le Grand Maître, et vit désormais avec eux dans les quartiers de la famille royale. Fils d'Arden, mort au combat. Possède une très forte empathie. Intelligent et très débrouillard, n'a pas froid aux yeux... ce qui peut déplaire à Liam ou Thayri.",
            etat: "Vivant"
        },
        {
            nom: "Liam/Timio",
            categorie: "Personnages principaux",
            image: "images/persos/Liam.jpg",
            age: "17 ans",
            descriptionPhysique: "Jeune homme, grand de 1.8m, cheveux blonds. Un peu musclé mais pas gringalet pour autant.",
            aptitudes: "Liam choisi, à son arrivée sur Terraria un objet rare, une pierre magique, une pierre de l'esprit. Celle-ci lui permet de manipuler l'environnement qui l'entoure par la pensée et de jouer avec l'esprit de manière générale. Il appelle cela : Manipulation de la trame. Elle lui permet de manipuler son environnement, les éléments, et même de parler aux animaux. En acceptant sa véritable identité, il découvre qu'il est un altérateur de réalité capable de matérialiser des objets et de remodeler le réel par sa seule volonté. Elle a fusionnée avec lui ce qui permet d'user de ses pouvoirs à volonté et ne peut jamais en être défait.",
            infosComplementaires: "Fait parti du trio d'origine avec Celes et Galathea. Il avait un frère jumeau, Timio, qui est décédé très jeune, lors d'un grave accident à la fête foraine, dont il s'est senti responsable longtemps. A tel point qu'il avait pris l'identité de son frère jumeau Timio en se faisant passer pour lui. Il a fait croire que c'était Liam qui était mort, ne pouvant se remettre de l'avoir perdu. Ce n'est que lors de la récupération du troisième codex, en entrant dans son propre esprit, qu'il comprit que Timio n'était pas mort de sa faute et il reprit alors sa véritable identité : Liam. Il aida à sauver la cité avec l'aide de ses amis et s'attacha tellement à Thayri, le fils du grand maître, qu'il fit tout pour le retrouver et le sauver quand son père décida de le tuer. Lors du Banquet de la Fraternité, il tisse un corps de chair temporaire pour Thayri grâce à la Trame, réduit en cendres le Registre des Règlements de la Cité et est officiellement proclamé Roi-Époux, gouvernant aux côtés de Thayri et élevant ensemble leur fils adoptif Kael.",
            etat: "Vivant"
        },
        {
            nom: "Nyssara",
            categorie: "Personnages principaux",
            image: "images/persos/Nyssara2.jpg",
            age: "17 ans",
            descriptionPhysique: "Humaine, longue chevelure ondulée bleu cyan aux mèches bleu nuit, yeux bleus profonds, teint clair, visage fin et élégant, lèvres rouges.",
            aptitudes: "Manipulation de l'energie astrale et cosmique, divination et visions prémonitoires, utilisation de cartes divinatoires et magiques",
            infosComplementaires: "Née lors de la Convergence Astrale — la nuit où la pleine lune et toutes les constellations majeures brillaient en même temps. Nyssara entretient un lien spirituel avec les astres et les constellations. Elle aide Galathea à installer les lanternes célestes pour le Banquet de la Fraternité avant d'être frappée par une sombre vision prémonitoire dans son sommeil. Elle porte constamment un collier orné d'une pierre de lune et considère Galathea comme sa soeur de coeur.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Je m’appelle Nyssara. Je suis née lors de la Convergence Astrale" }
        },
        {
            nom: "Tamara",
            categorie: "Personnages principaux",
            image: "images/persos/Tamara2.jpg",
            age: "160 ans",
            descriptionPhysique: "Demi-elfe d'1,60m, avec des cheveux violets et des yeux verts. Elle a des oreilles pointues. Sur son abdomen elle a une brûlure d'un sceau qui lui a été marqué au fer rouge",
            aptitudes: "Roublarde, camouflage, espionnage, crochetage, détection et désamorçage de pièges",
            infosComplementaires: "Née d'un père humain et d'une mère elfe, a été torturée et battue par une secte puis devait être sacrifiée au démon Azélion qui l'a sauvé par amour. Est toujours accompagnée de Vax son corbeau. Son sceau sur l'abdomen chauffe quand Azelion s'approche d'elle, ce qui se produit à nouveau dès la disparition du dôme lors du Banquet de la Fraternité. Pendant longtemps elle n'a eu que Dolios pour ami.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Dans le couloir ils rencontrèrent Tamara" }
        },
        {
            nom: "Thayri",
            categorie: "Personnages principaux",
            image: "images/persos/Thayri.jpg",
            age: "18 ans",
            descriptionPhysique: "Grand, cheveux bruns, belle ossature et relativement bien musclé.",
            aptitudes: "Aptutides non dévoilées à ce jour, on sait cependant que depuis sa fusion avec la cité, il peut ressentir ce qui s'y passe, la manipuler, entrer en phase avec elle et bien d'autres choses (comme accélérer la croissance des récoltes via les veines du Cristal d'Obsidienne). Ses pouvoirs persos ne sont pas encore dévoilés à ce jour.",
            infosComplementaires: "Fils du Grand Maître, il a aidé Liam, Celes et Galathéa à le vaincre, celui-ci ayant décidé de prendre le contrôle de la cité et de tuer ses amis. Il finira d'ailleurs par tuer Thayri, son propre fils en le faisant absorber dans le moteur de la cité. Doté d'un corps de chair temporaire façonné atome par atome par Liam (maintenu par le Cristal d'Obsidienne tant qu'il reste dans l'enceinte de la cité), il ouvre le Banquet de la Fraternité, proclame Liam Roi-Époux, nomme Celes et Galathea conseillères et cheffes des armées, et élève Kael avec Liam comme son fils adoptif.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Thayri, je m'appelle Thayri" }
        },
        {
            nom: "Valtor",
            categorie: "Personnages principaux",
            image: "images/persos/Valtor2.jpg",
            age: "Age inconnu",
            descriptionPhysique: "Cheveux mi-longs vert emeraude, barbe noire épaisse, yeu verts perçants, silhouette athlétique et musculature prononcée. Il privilégie les tenues sombres et élégantes.",
            aptitudes: "maîtrise de la magie ancienne, création de sceaux et de runes ancestrales, manipulation de l'énergie magique, création de barrières de protection, connaissance des rituels et des anciennes incantations.",
            infosComplementaires: "Ancien disciple d'Erydin, Valtor a longtemps été victime d'une malédiction dont il a été libéré grâce à Galathea. Il tient également le refuge animalier de Terraria où il a confié le bestiaire de la cité à Galathea, ainsi que la grande serre qui nourrit la cité. Il entretien désormais une relation amoureuse avec elle et s'apprête à devenir père.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Bonjour je me prénomme Valtor" }
        },

        // --- 2. Personnages secondaires ---
        {
            nom: "Ammout",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Créature divine gigantesque dotée d'une tête de crocodile imposante et de pattes massives.",
            aptitudes: "Dévoreuse d'âmes exécutant les sentences du tribunal d'Anubis",
            infosComplementaires: "Invoquée par Celes lors de sa fusion avec Anubis pour déchiqueter Rhadamanthe après que son cœur s'est révélé plus lourd que la plume de Maât.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Qu’Ammout la dévoreuse d’âmes fasse exécuter la sentence" }
        },
        {
            nom: "Anubis",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortel",
            descriptionPhysique: "Divinité égyptienne de l'au-delà, dont l'ombre à tête de chacal se projette à travers Celes lors de leur fusion.",
            aptitudes: "Pesée des âmes (balance et plume de Maât), jugement des morts et invocation d'Ammout",
            infosComplementaires: "Accepte d'unir temporairement son essence à celle de Celes afin de juger et punir Rhadamanthe qui souillait la fonction de juge des enfers.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "C’est ainsi qu’elle se présenta devant Anubis" }
        },
        {
            nom: "Arden",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Adulte (décédé)",
            descriptionPhysique: "Garde de la cité de Terraria portant une fine chaîne d'acier avec un médaillon autour du cou.",
            aptitudes: "Combat à la garde, courage et abnégation",
            infosComplementaires: "Père de Kael. Il travaillait aux forges inférieures et s'est sacrifié seul face aux machines arachnéennes du Grand Maître pour protéger son fils et ouvrir un passage à Liam. Une maison d'accueil porte désormais son nom : La Demeure d'Arden.",
            etat: "Mort",
            apparition: { chapitre: 7, recherche: "reposait le corps d'un garde de la cité" }
        },
        {
            nom: "Asher",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Asher.jpg",
            age: "500 ans environ",
            descriptionPhysique: "Vampire, habillé d'une tunique toujours noire et sombre",
            aptitudes: "Rapide, hypnotise ses proies, très bon combattant",
            infosComplementaires: "Est le père de Saphira",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "Là où toi et Asher ne risquez pas de la trouver" }
        },
        {
            nom: "Brutus",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Grosse brute semi-humaine très imposante, armée d'un gourdin",
            aptitudes: "Force brute colossale, sensibilité à la lumière vive",
            infosComplementaires: "Gardien habituel de la cité de Terraria. Le trio le croise dès son arrivée dans une grotte souterraine alors qu'il prenait quelques vacances",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "grosse brute épaisse" }
        },
        {
            nom: "Caleb",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Caleb 2.jpg",
            age: "mort à 7 ans",
            descriptionPhysique: "Garçon d’1m20 au cheveux et aux yeux bruns. Il a une apparence transparente de part sa nature.",
            aptitudes: "Télékinésie",
            infosComplementaires: "Est un fantome. À été enlevé sous les yeux de Celes puis tué par un psychopathe déguisé en clown. Très proche de Celes, il apparaît souvent sans qu’elle ne l’invoque pour l’aider.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Doucement, un petit garçon sortit de l’ombre, vêtu d’un short jaune" }
        },
        {
            nom: "Catalina",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une grande beauté résidant au palais de Terraria",
            aptitudes: "Magie des artefacts et de l'esprit",
            infosComplementaires: "L'une des trois mages du palais. Elle fusionne directement la Pierre de l'Esprit dans le front de Liam/Timio avant le départ de sa première quête",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "La troisième femme, du nom de Catalina" }
        },
        {
            nom: "Darch",
            categorie: "Personnages secondaires",
            image: "images/persos/Darch.jpg",
            age: "Age Iconnu",
            descriptionPhysique: "Imposant, grand, décharné, dangereux",
            aptitudes: "Fait peur jusque dans nos rêves",
            infosComplementaires: "C'est le chef des Wendigos, le premier rempart vers le royaume d'Asher",
            etat: "Mort"
        },
        {
            nom: "Erydan",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Homme portant une cape faite de feuilles tressées et un bâton gravé de symboles naturels.",
            aptitudes: "Magie sylvestre, création de voiles d'invisibilité pour dissimuler les voyageurs aux créatures de la nuit",
            infosComplementaires: "Habitant et guide du village de Lymphea. Après que Galathea et Valtor ont sauvé un enfant du village, il accepte de les conduire jusqu'à la clairière sacrée de la nymphe Ortylia.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Mon nom est Erydan" }
        },
        {
            nom: "Erydin",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "images/persos/Erydin.jpg",
            age: "À compléter",
            descriptionPhysique: "De longs cheveux blancs et un bâton magique",
            aptitudes: "À compléter.",
            infosComplementaires: "Mentor de Galathea et Valtor",
            etat: "Vivant"
        },
        {
            nom: "Griffin",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une beauté divine résidant au palais de Terraria",
            aptitudes: "Experte en magie, en survie et en connaissance des secrets de Terraria",
            infosComplementaires: "L'une des trois mages du palais. Elle confie à Galathea le collier en roche de Terraria et plumes de plumards permettant de comprendre la faune et la flore",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Les enfants je vous présente Griffin" }
        },
        {
            nom: "Icy",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Plusieurs siècles",
            descriptionPhysique: "Apparence jeune malgré ses centaines d'années (son corps et son esprit ne vieillissent pas)",
            aptitudes: "Maîtrise du pouvoir de la glace",
            infosComplementaires: "Cheffe des hors-la-loi bannis sur Omega. Assoiffée de vengeance envers Terraria, elle a envoyé ses sbires dérober le Cristal d'Obsidienne et enfermer la cité sous un dôme magique",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "La cheffe de Omega se prénomme Icy" }
        },
        {
            nom: "Iseult",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Jeune femme d'une grande beauté résidant au palais de Terraria",
            aptitudes: "Spécialiste de la magie de l'âme et de l'esprit",
            infosComplementaires: "L'une des trois mages du palais. Elle remet à Celes le Bracelet de l'Esprit permettant la projection astrale (« Spiritus evasio » / « Spiritus redeo »)",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Voici Iseult" }
        },
        {
            nom: "La Passeuse",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Femme à la peau bleue vêtue d'une longue robe blanche",
            aptitudes: "Gardienne de l'entre-monde et des âmes errantes",
            infosComplementaires: "Rencontrée par Celes lors de sa mort clinique contrôlée. Elle lui révèle que le traçage des runes lui a conféré un lien permanent avec les défunts sans bracelet, et confirme que les âmes errantes peuvent gagner leur libération en participant à la bataille.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Je suis la passeuse, la gardienne de cet endroit" }
        },
        {
            nom: "Le Grand Maître",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "images/persos/Grandmaitre.jpg",
            age: "65 ans",
            descriptionPhysique: "Homme d'âge mûr, légèrement embompoint, toujours très bien habillé et se tient parfaitement droit en permanence",
            aptitudes: "Manipulation de l'esprit, télékinésie",
            infosComplementaires: "Il était le grand chef de la cité depuis des décennies jusqu'à sa chute, provoqué par nos amis terriens et accompagné de son fils Thayri. Est le père de Thayri. A tué son fils Thayri peu de temps avant la bataille de la cité car il avait tout découvert de ses intentions et menaçait ses plans.",
            etat: "Mort",
            apparition: { chapitre: 1, recherche: "longue barbe blanche tout de bleu vêtu" }
        },
        {
            nom: "Leon",
            categorie: "Personnages secondaires",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Homme aux cheveux blonds, vêtu d'une tenue tactique sombre avec un écusson sur l'épaule et armé d'un pistolet muni d'une lampe torche.",
            aptitudes: "Tir de précision, survie en milieu hostile et combat contre les morts-vivants.",
            infosComplementaires: "Survivant issu de l'imaginaire vidéo-ludique de Liam (inspiré de Resident Evil), apparu dans la cathédrale lors de l'épreuve post-apocalyptique de l'esprit de Liam pour aider le trio face aux rôdeurs.",
            etat: "Illusion",
            apparition: { chapitre: 4, recherche: "Je m'appelle Leon" }
        },
        {
            nom: "Les Faucheuses",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortelles",
            descriptionPhysique: "Silhouettes sombres et spectrales invisibles aux yeux des vivants",
            aptitudes: "Présage de mort imminente, récolte des âmes",
            infosComplementaires: "Perçues uniquement par Celes dans les couloirs de la cité juste avant l'assaut du Grand Maître, annonçant l'imminence d'un massacre.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Les faucheuses. Ma chérie ce sont des faucheuses" }
        },
        {
            nom: "Les Sorcières du Cercle Noir",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Inconnu",
            descriptionPhysique: "Silhouettes drapées de noir aux capuches basses, aux mains marquées de symboles incandescents et aux yeux brillants d'une lueur violette.",
            aptitudes: "Magie corrosive, tissage de toiles d'énergie sombre bloquant la lumière, incantations collectives",
            infosComplementaires: "Invoquées depuis un portail runique céleste par l'imposteuse Morla. Après la mort de cette dernière, elles sont immobilisées par Celes et livrées aux âmes de leurs propres victimes.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "les sorcières du Cercle Noir prirent forme dans la brume" }
        },
        {
            nom: "Maître Lucan",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Adulte",
            descriptionPhysique: "Chef cuisinier du palais de Terraria.",
            aptitudes: "Cuisine réconfortante (spécialité : ragoût au bœuf et à la bière rousse)",
            infosComplementaires: "Prépare le premier vrai repas chaud de Kael dans les cuisines du palais après la bataille contre le Grand Maître.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "maître Lucan" }
        },
        {
            nom: "Marina",
            categorie: "Personnages secondaires",
            image: "",
            age: "Décédée",
            descriptionPhysique: "Âme spectrale de l'ancienne reine des mers, grand-mère de Dolios et mère de Triton",
            aptitudes: "Communication depuis l'au-delà via l'anneau familial et l'énergie de médium de Celes",
            infosComplementaires: "Ancienne propriétaire de l'anneau marin transmis de génération en génération. Elle apparaît devant son fils Triton pour lui prouver que Dolios a lui-même offert la bague à Celes par amour.",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Celès, je suis Marina, la mère de Triton" }
        },
        {
            nom: "Méduse (Médusa)",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Immortelle",
            descriptionPhysique: "Gorgone mythologique dont la chevelure est composée de serpents venimeux sifflants et dont le regard pétrifie.",
            aptitudes: "Regard pétrifiant, jets de venin, peau durcie par la magie",
            infosComplementaires: "Invoquée par le Grand Maître dans son atelier pour affronter Galathea. Vaincue et décapitée par Galathea après un combat acharné.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "Devant Galathea, se matérialisa Méduse" }
        },
        {
            nom: "Morla",
            categorie: "Personnages secondaires",
            image: "images/persos/Morla.jpg",
            age: "Âgée",
            descriptionPhysique: "Sorcière âgée aux cheveux blancs et au regard perçant, portant un médaillon orné d'une citrine et un anneau runique",
            aptitudes: "Surveillance et protection magique de la Tour Nuage depuis son portrait enchanté",
            infosComplementaires: "Véritable gardienne de la Tour Nuage, dont l'identité avait été usurpée par une imposteuse. Ancienne alliée de Vanessa Wheeler, la grand-mère de Celes, qui lui avait jadis sauvé la vie. Elle remet le premier fragment du Codex au trio.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "la sorcière nommée Morla" }
        },
        {
            nom: "Naelis",
            categorie: "Personnages secondaires",
            image: "images/persos/Naelis.jpg",
            age: "-9 mois",
            descriptionPhysique: "Garçon de 5 ans cheveux châtains et yeux verts",
            aptitudes: "Inconnu",
            infosComplementaires: "Futur enfant de Dolios et Celes. Une entité a pris son apparence lors d’une épreuve. Elle s’est sacrifiée pour leurs permettre de s’échapper.",
            etat: "pas né"
        },
        {
            nom: "Nyxara",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "",
            age: "Inconnu",
            descriptionPhysique: "Harpie imposante aux ailes sombres marquées de cicatrices",
            aptitudes: "Combat aérien, commandement des harpies",
            infosComplementaires: "Cheffe des vingt-cinq harpies qui répondent à l'appel de Galathea pour défendre la cité, en remerciement d'avoir jadis été épargnées sur la route de la Tour Nuage.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Leur cheffe, Nyxara, atterrit lourdement" }
        },
        {
            nom: "Octavius",
            categorie: "Personnages secondaires",
            image: "",
            age: "Âgé",
            descriptionPhysique: "Petit vieillard habillé de vert, semblant porter une carapace",
            aptitudes: "Parle le langage des coccinelles géantes, grande vivacité malgré son âge",
            infosComplementaires: "Messager fidèle du Grand Maître. Il accueille le trio à la sortie de la grotte sur le dos de sa coccinelle Esibela et sauve Timio d'une chute mortelle",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Je m'appelle Octavius" }
        },
        {
            nom: "Oritel et Marion",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "Parents biologiques de Galathea",
            aptitudes: "Défenseurs de Terraria",
            infosComplementaires: "Parents biologiques de Galathea. Marion est retournée sur Terre pour mettre Galathea au monde en sécurité et la confier à des amis proches. Tous deux sont ensuite partis en expédition dans les Terres Oubliées pour combattre les invasions ennemies et ne sont jamais revenus.",
            etat: "Disparus",
            apparition: { chapitre: 2, recherche: "Tes parents se nomment Oritel et Marion" }
        },
        {
            nom: "Ortylia",
            categorie: "Personnages secondaires",
            auteur: "Brice",
            image: "images/persos/Ortylia2.jpg",
            age: "Plus de 600 ans",
            descriptionPhysique: "Ortylia possède une longue chevelure argentée, des yeux dorés lumineux et une peau aux reflets légèrement bleutés. Ses majestueuses ailes translucides scintillent de nuances dorées et violettes. Elle porte une élégante tenue argentée ornée de motifs dorés et de pierres précieuses.",
            aptitudes: "Inconnu",
            infosComplementaires: "Sage, mystérieuse, bienveillante, majestueuse et profondément attachée à son royaume. Fondatrice de Lymphea il y a plus de six siècles, Ortylia est une figure légendaire, respectée comme la mère spirituelle de son peuple.",
            etat: "Vivant"
        },
        {
            nom: "Percy",
            categorie: "Personnages secondaires",
            image: "images/persos/Percy.jpg",
            age: "À compléter",
            descriptionPhysique: "Ressemble à un mort vivant.",
            aptitudes: "Inconnu",
            infosComplementaires: "Gouverne sur le Royaume des glaces avec Sansa, en l'absence de Celes",
            etat: "Mort-Vivant",
            apparition: { chapitre: 3, recherche: "Percy et Sansa resteront ici" }
        },
        {
            nom: "Rhadamanthe",
            categorie: "Personnages secondaires",
            auteur: "Vio",
            image: "",
            age: "Immortel",
            descriptionPhysique: "Guerrier imposant vêtu d'une armure sombre et armé d'une épée",
            aptitudes: "Juge des Enfers inspirant la terreur aux esprits ordinaires, force physique surhumaine, maîtrise de l'épée",
            infosComplementaires: "Invoqué par le Grand Maître pour affronter Celes. Jugé coupable d'impureté par Celes fusionnée avec Anubis, son cœur est dévoré par Ammout.",
            etat: "Mort",
            apparition: { chapitre: 5, recherche: "Devant elle se dressait Rhadamanthe le juge des enfers" }
        },
        {
            nom: "Sansa",
            categorie: "Personnages secondaires",
            image: "images/persos/Sansa.jpg",
            age: "À compléter",
            descriptionPhysique: "Ressemble à un mort vivant.",
            aptitudes: "inconnu",
            infosComplementaires: "Gouverne sur le Royaume des glaces avec Percy, en l'absence de Celes",
            etat: "Mort-Vivant",
            apparition: { chapitre: 3, recherche: "Percy et Sansa resteront ici" }
        },
        {
            nom: "Saphira",
            categorie: "Personnages secondaires",
            image: "images/persos/Saphira.jpg",
            age: "300 ans",
            descriptionPhysique: "Femme qui en jette, cheveux noirs et longs, visage fin, séduisante mais mortelle",
            aptitudes: "Rapidité, maniement des armes et redoutable au combat",
            infosComplementaires: "Fille d'Asher, elle a maudit le monde de Lymphea",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Elle se nomme Saphira" }
        },
        {
            nom: "Scalia",
            categorie: "Personnages secondaires",
            image: "images/persos/Scalia2.jpg",
            age: "45 ans",
            descriptionPhysique: "Longue chevelure brune et bouclée, yeux verts, visage mature aux traits prononcés. Elle porte une tenue d'aventurière aux couleurs naturelles, une couronne de bois de cerf et une sceptre orné d'un cristal émeraude.",
            aptitudes: "Manipulation de la terre et de la roche, contrôle des minéraux et des cristaux, utilisation d'un sceptre magique.",
            infosComplementaires: "Scalia possède une profonde connexion avec les entrailles de Terraria, elle canalise son energie élémentaire au travers de son sceptre.",
            etat: "Vivant"
        },
        {
            nom: "Thomas",
            categorie: "Personnages secondaires",
            image: "",
            age: "Enfant",
            descriptionPhysique: "Petit garçon fantomatique à l'ombre semi-transparente, enterré sous un grand arbre avec son jouet en bois représentant un cerf et un chasseur.",
            aptitudes: "Communication via la Spirit Box et interaction physique limitée avec l'environnement",
            infosComplementaires: "Esprit rencontré dans la maison hantée de l'esprit de Liam. Victime d'un accident de chasse mortel causé par son père qui a ensuite invoqué un démon à crâne de cerf pour tenter de le ramener à la vie. Il aide le trio à accomplir l'exorcisme avant de trouver la paix.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Au dos de la photo, une écriture tremblante avait inscrit : « Petit Thomas »" }
        },
        {
            nom: "Timio",
            categorie: "Personnages secondaires",
            auteur: "Yann",
            image: "",
            age: "Mort à 10 ans",
            descriptionPhysique: "Frère jumeau identique de Liam, portant un pull rayé rouge et bleu le soir de l'accident.",
            aptitudes: "Aucune",
            infosComplementaires: "Frère jumeau de Liam, d'un tempérament plus doux. Le soir où ils ont échangé leurs pulls à la fête foraine pour tromper des harceleurs, la barre de sécurité de leur manège a cédé et il a fait une chute mortelle. Son spectre a hanté l'esprit de Liam jusqu'à ce que ce dernier avoue la vérité et trouve la rédemption.",
            etat: "Mort",
            apparition: { chapitre: 4, recherche: "Timio avait un frère, un frère jumeau, Liam" }
        },
        {
            nom: "Triton",
            categorie: "Personnages secondaires",
            image: "",
            age: "À compléter",
            descriptionPhysique: "A compléter",
            aptitudes: "Vis sous l'eau",
            infosComplementaires: "Est le père de Dolios",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "mon père est Triton, le roi des mers" }
        },
        {
            nom: "Vanessa Wheeler",
            categorie: "Personnages secondaires",
            image: "",
            age: "Décédée",
            descriptionPhysique: "Grand-mère maternelle de Celes, apparue sous forme de brume spectrale",
            aptitudes: "Ancienne voyageuse entre la Terre et Terraria, communication depuis l'au-delà via sa croix",
            infosComplementaires: "Elle a élevé Celes et l'appelait affectueusement « ma petite sirène ». Jadis venue à Terraria au même âge que le trio, elle a sauvé la vie de Morla et œuvré comme conseillère auprès du Grand Maître. Depuis l'au-delà, elle guide Celes dans les moments critiques.",
            etat: "Mort",
            apparition: { chapitre: 2, recherche: "Célestine Wheeler, petite-fille de Vanessa Wheeler" }
        },
        {
            nom: "Zayne",
            categorie: "Personnages secondaires",
            image: "",
            age: "Âge inconnu",
            descriptionPhysique: "Homme aux yeux d'un bleu luminescent, enchaîné sur le trône du palais des glaces",
            aptitudes: "Ancien maître du royaume des glaces et du dragon Aether",
            infosComplementaires: "Condamné et enchaîné pour avoir trahi les habitants de son monde par avidité, perdant ainsi sa femme et son fils. Il demande à Celes de le tuer avec le poignard de glace afin de la désigner comme nouvelle maîtresse des lieux et de le libérer de sa malédiction.",
            etat: "Mort",
            apparition: { chapitre: 3, recherche: "Je suis le maître des lieux. Mon nom est Zayne" }
        }
    ],

    // ==========================================
    // 2. LIEUX (Ordre alphabétique)
    // ==========================================
    lieux: [
        // --- 1. Lieux principaux ---
        {
            nom: "La cité",
            categorie: "Lieux principaux",
            sousTitre: "La cité principale de Terraria",
            image: "",
            description: "La cité où vivent nos héros, sous le règne du Roi Thayri.",
            details: "La cité est vivante, elle possède un coeur, un moteur qui la maintient en état de fonctionner et est étroitement lié à Thayri depuis qu'il s'est fait aspirer à l'intérieur de celui-ci.",
            apparition: { chapitre: 1, recherche: "Vous êtes à la cité de Terraria" }
        },
        {
            nom: "Domaine d'Asher",
            categorie: "Lieux principaux",
            sousTitre: "Château du vampire Asher",
            image: "",
            description: "Lieu gouverné par Asher et sa fille Saphira, et abritant des vampires.",
            details: "Il y fait sombre et la lune rouge donne à ce lieu une allure ensanglantée."
        },
        {
            nom: "Esprit de Liam",
            categorie: "Lieux principaux",
            sousTitre: "3eme lieu où se cachait un codex. Voyage dans les cauchemars du trio",
            image: "images/lieux/Esprit de Liam.jpg",
            description: "3eme lieu abritant un codex, divisé en trois strates cauchemardesques : un grenier hanté par le clown de Ça, une maison de chasse aux fantômes (Phasmophobia) et une ville post-apocalyptique infestée de rôdeurs menant à une fête foraine abandonnée.",
            details: "Dans un état de faiblesse avancé, malade et évanoui, Liam incite ses amies à pénétrer dans son esprit par le biais de la magie. Tous les 3 doivent alors affronter leurs plus grandes peurs jusqu'à l'aveu final de Liam au pied du grand huit, permettant de récupérer le 3ème Codex et de recevoir les appels à l'aide de Thayri.",
            apparition: { chapitre: 4, recherche: "Votre corps restera ici mais vos esprits rejoindront Timio" }
        },
        {
            nom: "La Tour Nuage",
            categorie: "Lieux principaux",
            sousTitre: "1er lieu où se cachait un codex",
            image: "images/lieux/Tournuage.jpg",
            description: "C'est un chateau volant dans les nuages qui abritent des sorcieres",
            details: "La tour est vivante, elle possède un coeur comme un être humain.",
            apparition: { chapitre: 1, recherche: "se trouve à la Tour Nuage" }
        },
        {
            nom: "Le Cœur de la Cité (Puits central)",
            categorie: "Lieux principaux",
            sousTitre: "Sanctuaire souterrain abritant le noyau énergétique",
            image: "",
            description: "Vaste chambre circulaire d'une blancheur immaculée située tout en bas d'un puits de lumière vertical, sous la salle du trône du Grand Maître.",
            details: "Abrite la sphère d'énergie pure qui alimente la cité (avec laquelle Thayri a fusionné) ainsi que le réceptacle du Cristal d'Obsidienne. C'est ici que se joue l'affrontement final contre le Grand Maître.",
            apparition: { chapitre: 5, recherche: "Il atteignit enfin le bord du puits central" }
        },
        {
            nom: "Le Royaume des Glaces",
            categorie: "Lieux principaux",
            sousTitre: "2eme lieu où se cachait un codex",
            image: "",
            description: "lieu de glace, gouverné par Celes",
            details: "C'est à cet endroit qu'apparaît pour la premiere fois le Dragon blanc aux yeux bleus de Celes",
            apparition: { chapitre: 3, recherche: "au pays de l'hiver éternel" }
        },
        {
            nom: "Le Temple de la Vie",
            categorie: "Lieux principaux",
            sousTitre: "A son centre se trouve le Temple Pyramide protégeant le coeur de verre, qui servira de coeur de substitution pour Thayri",
            image: "images/lieux/Le Temple de la Vie.jpg",
            description: "Lieu sous terre, à de grandes profondeurs abritant une vie disparue depuis des millénaires à la surface : des dinosaures. Un golem de glace protège le coeur de verre, qui se trouve dans le temple Pyramide.",
            details: "En récupérant le coeur de verre, l'écosystème tout entier de ce lieu a été... détruit."
        },

        // --- 2. Lieux secondaires ---
        {
            nom: "L'Entre-Monde",
            categorie: "Lieux secondaires",
            sousTitre: "Plan spectral des âmes errantes",
            image: "",
            description: "Monde gris, brumeux et vidé de toute couleur situé entre la vie et la mort, gardé par la Passeuse.",
            details: "C'est là que patientent les âmes décédées avant d'avoir accompli leur but. Celes s'y rend lors d'une mort clinique contrôlée de 15 minutes pour recruter une armée de spectres en leur promettant la libération.",
            apparition: { chapitre: 5, recherche: "Ici tu es dans un entre-monde" }
        },
        {
            nom: "La Couronne d’Obsidienne",
            categorie: "Lieux secondaires",
            sousTitre: "Taverne des marchands et artisans de Terraria",
            image: "",
            description: "Ancienne taverne chaleureuse éclairée par des lanternes suspendues noircies par des années de fumée et de récits partagés.",
            details: "Longtemps étouffée par la peur des patrouilles de la Garde, elle renaît à la veille du Banquet de la Fraternité et accueille la rencontre complice entre Galathea et Nyssara.",
            apparition: { chapitre: 7, recherche: "La taverne de la Couronne d’Obsidienne débordait de vie" }
        },
        {
            nom: "La Demeure d'Arden (Maison de l'Avenir)",
            categorie: "Lieux secondaires",
            sousTitre: "Refuge pour les plus démunis dans les bas quartiers",
            image: "",
            description: "Ancien bureau des Recensements en pierre grise transformé par Liam grâce à la Trame en un bâtiment lumineux et sécurisé destiné à accueillir les enfants et habitants sans ressources.",
            details: "Baptisée ainsi en hommage éternel à Arden, le père de Kael, mort en héros lors de la bataille de la cité.",
            apparition: { chapitre: 7, recherche: "La Demeure d'Arden" }
        },
        {
            nom: "Le Bois Brisé",
            categorie: "Lieux secondaires",
            sousTitre: "Forêt périlleuse menant à la Tour Nuage",
            image: "",
            description: "Forêt semée d'embûches que le trio doit traverser pour atteindre la Tour Nuage.",
            details: "Lieu dangereux où rôdent des manipulateurs d'esprit.",
            apparition: { chapitre: 1, recherche: "traverser le Bois Brisé" }
        },
        {
            nom: "Le Refuge du Bois Enchanté",
            categorie: "Lieux secondaires",
            sousTitre: "Sanctuaire de soin pour les créatures de la forêt",
            image: "",
            description: "Sanctuaire préservé au cœur du Bois Enchanté où des fées guérisseuses veillent jour et nuit sur les animaux et esprits blessés, allongés sur des plateformes de bois clair et de mousse.",
            details: "C'est dans la salle des racines de ce refuge qu'Astro a été maintenu en vie avant d'être guéri par Galathea grâce à la sève du Saule Pleureur.",
            apparition: { chapitre: 7, recherche: "jusqu’au refuge du Bois Enchanté" }
        },
        {
            nom: "Le Saule Pleureur de Lymphea",
            categorie: "Lieux secondaires",
            sousTitre: "Arbre sacré au cœur de la réserve de Lymphea",
            image: "",
            description: "Arbre titanesque aux branches retombant en une pluie de lumière argentée, situé dans une crique sacrée au centre de Lymphea.",
            details: "Sa sève dorée possède le pouvoir unique de guérir n'importe quel maléfice ou maladie. Éveillé par Galathea, dernière héritière des gardiens de Lymphea, il a permis de lever la malédiction de Saphira et de sauver Astro.",
            apparition: { chapitre: 7, recherche: "Le Saule Pleureur se dressait devant eux" }
        },
        {
            nom: "Les Bois Enchantés de Terralia",
            categorie: "Lieux secondaires",
            sousTitre: "Forêt sacrée gouvernée par la reine Scalia",
            image: "",
            description: "Forêt ancienne et vivante peuplée d'arbres luminescents, de fleurs flottantes, de gnomes, d'elfes et de nymphes, dissimulée par une barrière naturelle.",
            details: "Renferme le Sceptre de Lymphea. Valtor y a déclenché un rituel interdit qui corrompait les bois avant d'être purifié par Galathea.",
            apparition: { chapitre: 5, recherche: "tu vas devoir récupérer le sceptre de Lymphea qui se trouve dans les bois enchantés de Terralia" }
        },
        {
            nom: "Les Eaux Interdites",
            categorie: "Lieux secondaires",
            sousTitre: "Territoire maritime périlleux menant au Royaume des Glaces",
            image: "",
            description: "Zone maritime dangereuse peuplée de créatures marines hostiles aux habitants de la terre ferme suite à d'anciennes trahisons.",
            details: "Gouvernées par le roi Triton et surveillées par les sirènes maudites, les Selbries et le Kraken.",
            apparition: { chapitre: 3, recherche: "atteindre les eaux interdites" }
        },
        {
            nom: "Les Terres Noires",
            categorie: "Lieux secondaires",
            sousTitre: "Territoire des pillards menaçant Terraria",
            image: "",
            description: "Contrée hostile d'où proviennent des pillards qui attaquent régulièrement la cité de Terraria.",
            details: "Mentionnées par le Grand Maître comme l'une des menaces extérieures contre lesquelles il protège la cité.",
            apparition: { chapitre: 1, recherche: "pillards des Terres Noires" }
        },
        {
            nom: "Les Terres Oubliées",
            categorie: "Lieux secondaires",
            sousTitre: "Contrée dangereuse où ont disparu les parents de Galathea",
            image: "",
            description: "Région reculée et périlleuse située au-delà des frontières habituelles de Terraria.",
            details: "Oritel et Marion, les parents biologiques de Galathea, y sont partis en expédition pour lutter contre les invasions ennemies et n'en sont jamais revenus.",
            apparition: { chapitre: 2, recherche: "expédition dans les Terres Oubliées" }
        },
        {
            nom: "Lymphea",
            categorie: "Lieux secondaires",
            sousTitre: "Berceau de la nature",
            image: "",
            description: "Lieu gouverné par la nymphe Ortylia et peuplé de créatures de la nature en tout genre.",
            details: "Un saule pleureur sacré est caché au cœur de Lymphea et sa sève dorée accomplit des miracles de guérison."
        },
        {
            nom: "Omega",
            categorie: "Lieux secondaires",
            sousTitre: "Monde glacial d'exil dirigé par Icy",
            image: "",
            description: "Univers glacial à l'atmosphère rude où un ancêtre du Grand Maître a banni tous les hors-la-loi ayant causé du tort à Terraria.",
            details: "Gouverné par Icy, qui maîtrise la glace. C'est là que le Cristal d'Obsidienne a été emporté.",
            apparition: { chapitre: 1, recherche: "un univers nommé Omega" }
        },
        {
            nom: "The Rocalus",
            categorie: "Lieux secondaires",
            sousTitre: "Taverne et lac situés sur la place centrale de Terraria",
            image: "",
            description: "Petit bar de la place centrale bordant le lac de Rocalus au cœur de Terraria.",
            details: "C'est devant cet établissement que Galathea et Celes ressentent l'onde de choc émise par l'esprit de Timio et voient apparaître une silhouette menaçante dans les nuages au-dessus du lac.",
            apparition: { chapitre: 4, recherche: "elle observa un petit bar nommé The Rocalus" }
        },
        {
            nom: "Tunnel des Wendigos",
            categorie: "Lieux secondaires",
            sousTitre: "Tunnels et grottes souterraines abritant les Wendigos",
            image: "",
            description: "Lieu gouverné par Darch, abritant la colonnies des Wendigos.",
            details: "Ce sont des tunnels où l'on peut s'y perdre, cachant des wendigos capables de vous manger si vous vous y aventurez."
        }
    ],

    // ==========================================
    // 3. FAUNE (Ordre alphabétique)
    // ==========================================
    faune: [
        {
            nom: "Aether",
            description: "Dragon blanc aux yeux bleus de Celes",
            image: "images/faune/Aether.jpg",
            infosComplementaires: "Probablement volé a Kaïba, mais on ne dira rien...",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "un immense dragon blanc aux yeux bleus" }
        },
        {
            nom: "Ailurion",
            description: "Grand félin ailé au pelage clair ou sombre, gardien silencieux des chemins oubliés du Bois Enchanté et de Lymphea.",
            image: "",
            infosComplementaires: "Capable de courir avec une agilité extrême entre les racines et de planer sans bruit dans la brume. Prêté par Scalia puis par Ortylia pour servir de monture à Galathea et Valtor.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "il s’agissait d’un ailurion" }
        },
        {
            nom: "Armée de Zayne (Soldats des glaces, Mammouths et Yétis)",
            description: "Légion ancienne composée de centaines de guerriers à la peau blanche comme la neige et aux cornes de glace, accompagnée de mammouths et de yétis.",
            image: "",
            infosComplementaires: "Endormie dans une grotte gelée du Royaume des Glaces, elle est réveillée par Celes qui gagne son commandement en battant son chef en duel.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "prisonniers de la glace, des centaines de soldats, de mammouths et de yétis" }
        },
        {
            nom: "Armée sylvestre de Terralia (Colossus Sylvae, Thalorim, Dragons-mousses...)",
            description: "Coalition de créatures naturelles et magiques : cerfs titanesques purificateurs, loups d'écorce, panthères d'ombre (menées par une panthère rose), bisons racinaires, faucons solaires, chouettes lunaires, dryades, gardiens-ronciers, Colossus Sylvae et Thalorim.",
            image: "",
            infosComplementaires: "Réunie par Galathea grâce au Sceptre de Lymphea pour défendre la cité contre la légion mécanique du Grand Maître.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Vingt gardiens-ronciers surgirent du sol" }
        },
        {
            nom: "Artax",
            description: "Grand rapace vert de Celes (Thunder Bird)",
            image: "images/faune/Artax.jpg",
            infosComplementaires: "Puissant et rapide, il a choisi Celes dans la salle du trône du palais de Terraria pour l'accompagner dans sa quête",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Il semblerait qu'Artax t'apprécie beaucoup" }
        },
        {
            nom: "Astro",
            description: "Renard à neuf queues au pelage vert emeraude et blanc. Agile, affectueux et loyal, il ne possède aucune aptitude particulière.",
            image: "images/faune/Astro2.jpg",
            infosComplementaires: "Rencontré par Galathea dans le refuge de Valtor (alors appelé Loup Épineux à Crinière Verte dont la famille avait été tuée par des braconniers) puis sauvé de la mort par cette dernière grâce à la sève du saule pleureur de Lymphea. Depuis il est devenu son fidèle compagnon.",
            etat: "Vivant",
            apparition: { chapitre: 2, recherche: "Mit navn er Astro" }
        },
        {
            nom: "Azzuria",
            description: "Rapace gigantesque au plumage bleu saphir et aux reflets dorés, parcourus d'éclairs. Rapide comme la foudre, il possède une agilité exceptionnelle et des serres redoutables.",
            image: "images/faune/Azzuria2.jpg",
            infosComplementaires: "Fidèle compagnon de Galathea, Azzuria lui sert de monture aérienne et peut parcourir de grande distances en un temps record. Elle est très gourmande et raffole des cacahuètes et graines de tournesol.",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Azzuria se déplace en furtivité" }
        },
        {
            nom: "Completer avec le nom des 3 loups",
            description: "Loups",
            image: "",
            infosComplementaires: "Ce sont les loups qui vont permettre à nos héros de se déplacer rapidement par voix terrestre",
            etat: "Vivant"
        },
        {
            nom: "Condor",
            description: "Griffon de Liam (Thunder Bird)",
            image: "images/faune/Condor.jpg",
            infosComplementaires: "Condor est le premier animal de Liam. Il a su devenir ami et en phase avec cet animal alors que Liam déteste la hauteur. Condor a été blessé à l'aile lors d'une mission vers tour nuage, mais Galathea a réalisé un remède pour le soigner.",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Tu as été choisi par Condor" }
        },
        {
            nom: "Corbeaux des ténèbres",
            description: "Nuée de corbeaux surnaturels aux plumes absorbant la lumière et aux yeux brillants.",
            image: "",
            infosComplementaires: "Invoqués par Galathea grâce à son pacte de sang et de silence (« Corvi tenebrarum ») pour repérer et ralentir la horde de rôdeurs.",
            etat: "Vivant",
            apparition: { chapitre: 4, recherche: "Une dizaine de corbeaux surgirent" }
        },
        {
            nom: "Créatures maudites de Lymphea (Loups corrompus)",
            description: "Loups gigantesques dont le corps est formé d'écorce, de racines mortes et de fissures incandescentes rouges, aux yeux luisants d'une lueur maléfique.",
            image: "",
            infosComplementaires: "Déformés par la malédiction de Saphira, ils rôdent la nuit à Lymphea et dévorent toute forme de vie. L'ancien grand gardien de Lymphea en faisait partie avant d'être purifié par Galathea et Valtor.",
            etat: "Purifié",
            apparition: { chapitre: 7, recherche: "La créature avait la forme d’un loup immense" }
        },
        {
            nom: "Dragons des glaces",
            description: "Vingt dragons majestueux originaires des terres gelées",
            image: "",
            infosComplementaires: "Rassemblés spontanément par Aether (le dragon blanc de Celes) pour venir renforcer la défense de la cité.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "Il était accompagné d’une vingtaine d’autres dragons" }
        },
        {
            nom: "Esibela",
            description: "Coccinelle géante verte et orange",
            image: "",
            infosComplementaires: "Monture végétarienne d'Octavius, capable de voler sur de longues distances et d'attraper quelqu'un en plein vol",
            etat: "Vivant",
            apparition: { chapitre: 1, recherche: "Esibela est végétarienne" }
        },
        {
            nom: "Fées guérisseuses",
            description: "Petites créatures lumineuses résidant au refuge du Bois Enchanté.",
            image: "",
            infosComplementaires: "Elles veillent jour et nuit sur les créatures blessées de la forêt et ont maintenu Astro en vie jusqu'au retour de Galathea.",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Des fées guérisseuses y veillaient jour et nuit" }
        },
        {
            nom: "Kraken",
            description: "Créature marine colossale dotée de tentacules géantes et d'énormes yeux",
            image: "",
            infosComplementaires: "Monture et gardien du roi Triton dans les eaux interdites. Il sauve Timio et Celes de la noyade en les déposant sur le pont du navire.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "elle était devant le Kraken" }
        },
        {
            nom: "Légion de fer et machines arachnéennes",
            description: "Armée mécanique et sombre composée de soldats en armure d'acier organique aux yeux brillants et d'immenses araignées de guerre aux pattes de cristal tranchantes.",
            image: "",
            infosComplementaires: "Invoquée par le Grand Maître depuis des gouffres ouverts dans le sol de la cité grâce au pouvoir du Cristal d'Obsidienne.",
            etat: "Détruit",
            apparition: { chapitre: 5, recherche: "des machines de guerre arachnéennes, aux pattes de cristal tranchantes" }
        },
        {
            nom: "Léviathans et créatures marines de Triton",
            description: "Armée aquatique comprenant 5 krakens, 20 léviathans et une centaine de créatures marines.",
            image: "",
            infosComplementaires: "Confiée par le roi Triton à Celes pour protéger Dolios, ses amis et le port de la cité.",
            etat: "Vivant",
            apparition: { chapitre: 5, recherche: "surgir à la surface 5 krakens, 20 léviathans et une centaine de créatures marines" }
        },
        {
            nom: "Selbrie",
            description: "Entité marine féroce mi-homme, mi-pieuvre qui commande les sirènes",
            image: "",
            infosComplementaires: "Son cri strident est capable de faire perdre l'audition, mais peut être neutralisé pendant une dizaine de minutes à l'aide d'un micro parabolique.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "C'est un Selbrie" }
        },
        {
            nom: "Sirènes maudites",
            description: "Créatures marines vivant en banc dans les eaux interdites",
            image: "images/histoire/Sirenes.jpg",
            infosComplementaires: "Leur chant mélodieux et sensuel envoûte les hommes pour les attirer au fond de l'eau et les noyer.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "dans le domaine des sirènes maudites" }
        },
        {
            nom: "Vax",
            description: "Animal de compagnie",
            image: "images/faune/Vax.jpg",
            age: "3 ans",
            infosComplementaires: "Corbeau noir, veille et protège Tamara dans l'ombre",
            etat: "Vivant",
            apparition: { chapitre: 7, recherche: "Dès qu’elle referma la porte, un corbeau entra par la fenêtre" }
        },
        {
            nom: "Willy",
            description: "Orque des eaux interdites",
            image: "",
            infosComplementaires: "Ami fidèle du prince Dolios. Il prévient Timio de l'embuscade des sirènes par télépathie, le sauve de la noyade et reçoit l'ordre du roi Triton d'escorter le navire du trio.",
            etat: "Vivant",
            apparition: { chapitre: 3, recherche: "je laisse Willy l'orque avec vous" }
        }
    ],

    // ==========================================
    // 4. OBJETS & ARTEFACTS (Ordre alphabétique)
    // ==========================================
    objets: [
        {
            nom: "Anneau de Triton",
            categorie: "Relique",
            image: "",
            description: "Anneau familial ayant appartenu à Marina, la grand-mère de Dolios, et transmis de génération en génération chez les souverains des mers.",
            infosComplementaires: "Confié par Dolios à Celes sur sa chaîne pour prouver au peuple de la mer qu'elle est sous sa protection et lui permettre d'invoquer l'esprit de Marina.",
            apparition: { chapitre: 3, recherche: "Dolios sortit un anneau de sa poche" }
        },
        {
            nom: "Armes du trio (Palais de Terraria)",
            categorie: "Équipement",
            image: "",
            description: "Armes choisies dans l'armurerie du palais avant la première mission : deux pointes serties de rubis verts reliées par une fine chaîne pour Timio, une arbalète pour Galathea et une dague pour Celes.",
            infosComplementaires: "Les pointes de Timio se portent discrètement au bas du dos grâce à un harnais.",
            apparition: { chapitre: 1, recherche: "s'équipa d'une dague en attendant ses amis" }
        },
        {
            nom: "Balance d'Anubis et Plume de Maât",
            categorie: "Relique",
            image: "",
            description: "Balance divine matérialisée en lévitation par Celes lors de sa fusion avec Anubis, accompagnée de la plume de la déesse Maât.",
            infosComplementaires: "Sert à peser le cœur des condamnés. Le cœur impur de Rhadamanthe s'étant révélé plus lourd que la plume, il a été livré à Ammout.",
            apparition: { chapitre: 5, recherche: "Elle fit apparaître la balance d’Anubis devant elle" }
        },
        {
            nom: "Bateau des pirates maudits",
            categorie: "Équipement",
            image: "",
            description: "Navire affrété par le Grand Maître pour traverser les eaux interdites jusqu'au pays de l'hiver éternel.",
            infosComplementaires: "Son équipage est composé de pirates maudits après avoir volé un trésor : plus morts que vivants, ils n'ont plus d'ADN et peuvent franchir le dôme, mais ne peuvent jamais poser le pied sur la terre ferme.",
            apparition: { chapitre: 3, recherche: "Votre équipage sera constitué de pauvres pirates maudits" }
        },
        {
            nom: "Bestiaire de la cité",
            categorie: "Grimoire",
            image: "",
            description: "Manuscrit ancien répertoriant toutes les créatures de Terraria, leurs fiches descriptives et les remèdes permettant de les soigner.",
            infosComplementaires: "Rédigé dans une langue ancestrale proche du sanskrit que seul le collier de Galathea permet de déchiffrer. Confié par Valtor, il a permis de concocter la potion de guérison pour l'aile de Condor.",
            apparition: { chapitre: 2, recherche: "Dans ma bibliothèque se trouve un bestiaire" }
        },
        {
            nom: "Bracelet de l'Esprit",
            categorie: "Objet magique",
            image: "",
            description: "Bracelet orné d'une pierre lumineuse remis à Celes par Iseult.",
            infosComplementaires: "Permet à son porteur de projeter son esprit hors de son corps via la formule « Spiritus evasio » et de revenir via « Spiritus redeo ». La pierre s'éteint tant que le corps reste inerte. Son port a blanchi les cheveux de Celes.",
            apparition: { chapitre: 1, recherche: "Voici maintenant le Bracelet de l'Esprit" }
        },
        {
            nom: "Bracelet holographique",
            categorie: "Objet magique",
            image: "",
            description: "Bracelet de communication remis à Galathea par Valtor.",
            infosComplementaires: "En appuyant sur une zone précise du bracelet, le visage de Valtor apparaît en hologramme pour communiquer à distance à travers Terraria.",
            apparition: { chapitre: 2, recherche: "Valtor lui donna alors un bracelet holographique" }
        },
        {
            nom: "Carte de Terraria",
            categorie: "Objet magique",
            image: "",
            description: "Carte ancienne en bois bordée d'inscriptions méconnues, sertie de rubis.",
            infosComplementaires: "Trouvée dans un coffre de la cabane en Bretagne par Timio, elle a ouvert le portail vers Terraria. Une version géante dans la bibliothèque du Grand Maître évolue en temps réel selon l'avancée de l'armée de l'Ombre.",
            apparition: { chapitre: 0, recherche: "Une sorte de carte en bois" }
        },
        {
            nom: "Cartes Astrales de Nyssara",
            categorie: "Objet magique",
            image: "",
            description: "Jeu de cartes divinatoires en bois gravé de symboles de constellations utilisé par Nyssara sous la lumière de la pleine lune.",
            infosComplementaires: "Au terme du Banquet de la Fraternité, un tirage révèle une silhouette brisée traversée par une ombre noire, annonçant le retour d'une menace tapie dans l'obscurité.",
            apparition: { chapitre: 7, recherche: "où reposait un jeu de cartes astrales" }
        },
        {
            nom: "Codex (4 fragments)",
            categorie: "Objet magique",
            image: "",
            description: "Livre ancien aux pages dorées et ornées d'or, divisé en quatre fragments dissimulés à travers Terraria.",
            infosComplementaires: "Renferme des incantations de magie blanche que seul le Grand Maître peut déchiffrer pour affaiblir le dôme magique. Le 1er fragment a été récupéré à la Tour Nuage auprès de Morla, le 2e au Royaume des Glaces et le 3e matérialisé directement par la volonté de Liam dans son propre esprit.",
            apparition: { chapitre: 1, recherche: "récupérer 4 fragments d'un codex" }
        },
        {
            nom: "Collier de la faune et de la flore",
            categorie: "Objet magique",
            image: "",
            description: "Collier façonné à partir de la roche de Terraria et orné de plumes de plumards, remis à Galathea par Griffin.",
            infosComplementaires: "Permet à celle qui le porte de comprendre et parler le langage des animaux et des plantes, ainsi que de déchiffrer des langues anciennes liées à la nature.",
            apparition: { chapitre: 1, recherche: "un collier fabriqué à partir de la roche de Terraria" }
        },
        {
            nom: "Colliers de Lymphea",
            categorie: "Objet magique",
            image: "",
            description: "Trois colliers ornés du symbole de Lymphea sur lesquels sont gravés les noms de Galathea, Liam et Celes.",
            infosComplementaires: "Offerts par la nymphe Ortylia à Galathea et Valtor en signe de reconnaissance et d'hospitalité éternelle après la libération de Lymphea.",
            apparition: { chapitre: 7, recherche: "Elle offrit trois colliers avec le symbole de Limphea" }
        },
        {
            nom: "Conque marine de Celes",
            categorie: "Objet",
            image: "",
            description: "Magnifique coquillage vide ramassé par Celes au fond de l'océan lors de sa visite au palais du roi Triton.",
            infosComplementaires: "Offerte au petit Kael à son retour à la cité pour qu'il puisse écouter le murmure de l'océan en la portant à son oreille.",
            apparition: { chapitre: 7, recherche: "Celes remarqua une magnifique conque vide" }
        },
        {
            nom: "Cristal d'Obsidienne",
            categorie: "Relique",
            image: "",
            description: "Cristal énergétique constituant le cœur même de la cité de Terraria.",
            infosComplementaires: "Alimente les portails entre mondes ainsi que les systèmes de défense, d'armement et les boucliers de la cité. Dérobé par les sbires d'Icy.",
            apparition: { chapitre: 1, recherche: "Le Cristal d'Obsidienne qui donne l'énergie" }
        },
        {
            nom: "Croix de Vanessa Wheeler",
            categorie: "Relique",
            image: "",
            description: "Chaîne ornée d'une croix léguée à Celes par sa grand-mère Vanessa Wheeler.",
            infosComplementaires: "Sert d'ancrage spirituel permettant à Celes d'entendre la voix de sa grand-mère depuis l'au-delà lorsqu'elle la porte.",
            apparition: { chapitre: 2, recherche: "La croix qu'elle ne quittait jamais se mit à luire" }
        },
        {
            nom: "Dague de Liam",
            categorie: "Équipement",
            image: "",
            description: "Dague portée par Liam à sa ceinture",
            infosComplementaires: "Saisie par la forme spectrale de Thayri lors de l'affrontement final pour transpercer le cœur de son père le Grand Maître et servir de conducteur à l'énergie purificatrice du moteur de la cité.",
            apparition: { chapitre: 5, recherche: "il saisit la dague que Liam portait à sa ceinture" }
        },
        {
            nom: "Écharpe du Grand Maître",
            categorie: "Objet",
            image: "",
            description: "Écharpe personnelle récupérée par Tamara dans l'ancien atelier du Grand Maître.",
            infosComplementaires: "Utilisée comme lien matériel au centre d'un cercle runique arrosé de sang et d'herbes pour accomplir le rituel de bannissement et détruire l'esprit vengeur du Grand Maître.",
            apparition: { chapitre: 7, recherche: "Elle prit une écharpe qui lui appartenait" }
        },
        {
            nom: "Encre d'Ingaoué",
            categorie: "Objet magique",
            image: "",
            description: "Liquide légèrement brillant qui tournoie de lui-même, conservé dans la salle des artefacts du palais.",
            infosComplementaires: "Trempée au contact du Cristal d'Obsidienne, elle offre une protection accrue contre les blessures physiques, accélère la récupération contre la fatigue et la faim et peut parfois éviter la mort.",
            apparition: { chapitre: 1, recherche: "C'est l'encre d'Ingaoué" }
        },
        {
            nom: "Étoile de Réconfort",
            categorie: "Objet magique",
            image: "",
            description: "Petit cristal translucide de la taille d'une bille forgé par Liam à partir de la vapeur d'eau condensée et de l'énergie de la Trame.",
            infosComplementaires: "Offert à Kael pour chasser la peur du noir. Serré dans la main de l'enfant, le cristal a servi de phare lumineux dans l'inconscient de Celes pour l'aider à sortir de sa catatonie.",
            apparition: { chapitre: 7, recherche: "C'est une Étoile de Réconfort, Kael" }
        },
        {
            nom: "Fleur lumineuse de Lymphea",
            categorie: "Objet magique",
            image: "",
            description: "Fleur rare aux pétales blancs bordés de vert émeraude diffusant une douce lueur émeraude.",
            infosComplementaires: "Cueillie par Galathea dans un jardin suspendu de Terraria et offerte à Kael dans les cuisines royales. Sensible aux cœurs purs, elle ne fane jamais et lui rappelle que quelqu'un veille toujours sur lui.",
            apparition: { chapitre: 7, recherche: "Elle réagit aux cœurs sensibles, répondit doucement Galathea" }
        },
        {
            nom: "Graines anciennes du Bois Enchanté",
            categorie: "Objet magique",
            image: "",
            description: "Petite bourse de cuir contenant des graines issues des profondeurs du Bois Enchanté, confiée à Galathea par Scalia.",
            infosComplementaires: "Permettent de se reconnecter à la nature originelle si la terre de Lymphea devient instable.",
            apparition: { chapitre: 7, recherche: "Ces graines sont anciennes" }
        },
        {
            nom: "Pendentif d'essence de Valtor",
            categorie: "Objet magique",
            image: "",
            description: "Petit bijou dissimulé dans le chignon de Galathea, renfermant une essence confiée par Valtor lors de sa visite dans sa serre.",
            infosComplementaires: "Permet d'allumer un feu par simple friction au contact du bois, même lorsque celui-ci est humide.",
            apparition: { chapitre: 3, recherche: "Utilise mon pendentif qui se trouve dans mon chignon" }
        },
        {
            nom: "Pendentif-pentacle des quatre bêtes sacrées",
            categorie: "Relique",
            image: "",
            description: "Pendentif en forme de pentacle découvert autour d'un crucifix dans la cave de l'épreuve mentale de Liam.",
            infosComplementaires: "En le passant autour de son cou, le pentacle s'est gravé sur la peau de Galathea avec les symboles d'une tortue noire, d'un dragon, d'un vermillon et d'un tigre blanc, lui conférant le pouvoir de métamorphose animale.",
            apparition: { chapitre: 4, recherche: "un pendentif en forme de pentacle qui était autour du crucifix" }
        },
        {
            nom: "Pierre de l'Esprit",
            categorie: "Objet magique",
            image: "",
            description: "Petite pierre brillante pas plus grande qu'une noisette remise à Timio/Liam par Catalina.",
            infosComplementaires: "Fusionnée directement dans le front de Timio. Elle permet de percevoir et de contrôler son environnement et les esprits (« Manipulation de la trame »).",
            apparition: { chapitre: 1, recherche: "La Pierre de l'Esprit, dit-elle" }
        },
        {
            nom: "Poignard de glace",
            categorie: "Relique",
            image: "",
            description: "Dague forgée dans une glace magique, conservée dans le coffre de la salle du trône du palais des glaces aux côtés du deuxième fragment du Codex.",
            infosComplementaires: "Seule arme capable de tuer le maître des glaces pour le libérer de sa malédiction et transmettre le titre ainsi que les pouvoirs du royaume à celui qui porte le coup.",
            apparition: { chapitre: 3, recherche: "un poignard de glace" }
        },
        {
            nom: "Potion de projection astrale de Dolios",
            categorie: "Potion",
            image: "",
            description: "Breuvage fumant préparé en urgence par Dolios dans deux verres pour Celes et Galathea.",
            infosComplementaires: "Plonge le corps physique dans un sommeil profond tout en projetant l'esprit des buveuses directement dans l'esprit tourmenté de Liam.",
            apparition: { chapitre: 4, recherche: "Dolios revint avec deux verres fumants" }
        },
        {
            nom: "Registre des Règlements de la Cité",
            categorie: "Grimoire",
            image: "",
            description: "Épais grimoire relié de cuir sombre retrouvé par Liam dans les décombres du bureau du Grand Maître, consignant des siècles de lois discriminatoires, de taxes sur la pauvreté et de saisies.",
            infosComplementaires: "Lors du discours d'ouverture du Banquet de la Fraternité, Liam le réduit en cendres par combustion moléculaire devant le peuple assemblé, marquant la fin définitive de l'oppression.",
            apparition: { chapitre: 7, recherche: "le registre des Règlements de la Cité" }
        },
        {
            nom: "Remède pour Condor",
            categorie: "Potion",
            image: "",
            description: "Potion de guérison concoctée par Galathea et Valtor à partir d'une plume de Kuruku, de trois baies de Nymphus et d'eau sacrée de la vallée.",
            infosComplementaires: "Permet de soigner l'aile blessée de Condor suite à l'attaque de la Harpie près de la Tour Nuage.",
            apparition: { chapitre: 3, recherche: "concevoir le remède qui permettra de guérir Condor" }
        },
        {
            nom: "Rubis d'alerte",
            categorie: "Objet magique",
            image: "",
            description: "Pierres précieuses confiées au trio par le Grand Maître avant leur départ pour la Tour Nuage.",
            infosComplementaires: "Elles luisent automatiquement lorsque des ennemis approchent.",
            apparition: { chapitre: 1, recherche: "je vous fournis des rubis qui luiront" }
        },
        {
            nom: "Sceptre de glace",
            categorie: "Relique",
            image: "",
            description: "Magnifique sceptre lumineux découvert par Celes dans un coffre gelé du salon du palais des glaces.",
            infosComplementaires: "Gèle quiconque le touche sans être reconnu comme maître des lieux (à l'exception des hommes sur lesquels le château n'agit pas). Une fois devenue maîtresse du royaume, Celes l'utilise pour briser la glace emprisonnant Galathea.",
            apparition: { chapitre: 3, recherche: "un magnifique sceptre de glace" }
        },
        {
            nom: "Sceptre de Lymphea",
            categorie: "Relique",
            image: "",
            description: "Sceptre ancien en bois noir et ivoire incrusté d'un cristal vert vibrant, détenu à l'origine par la reine Scalia.",
            infosComplementaires: "Après la purification de Valtor, le sceptre choisit Galathea et devient vivant, parcouru de veines d'or végétales et de feuilles translucides. Il lui permet d'appeler et d'unir toute la faune et la flore de Terraria.",
            apparition: { chapitre: 5, recherche: "tu vas devoir récupérer le sceptre de Lymphea" }
        },
        {
            nom: "Sève du Saule Pleureur",
            categorie: "Potion",
            image: "",
            description: "Liquide d'or végétal lumineux recueilli au pied du Saule Pleureur sacré de Lymphea dans un flacon confié par Ortylia.",
            infosComplementaires: "Possède le pouvoir de guérir n'importe quel maléfice ou maladie. Mélangée à l'eau d'une coupe de roses sacrées par Galathea, elle a sauvé Astro d'une mort certaine.",
            apparition: { chapitre: 7, recherche: "Un petit ruisseau d’or végétal coula" }
        }
    ],

    // ==========================================
    // 5. GALERIE
    // ==========================================
    galerie: [
        "images/galerie/Scene1.jpg",
        "images/galerie/Scene2.jpg",
        "images/galerie/Scene3.jpg",
        "images/galerie/Scene4.jpg",
        "images/galerie/Scene5.jpg",
        "images/galerie/Scene6.jpg",
        "images/galerie/Scene7.png",
        "images/galerie/Scene8.png",
        "images/galerie/Scene9.png",
        "images/galerie/Scene10.png",
        "images/galerie/Scene11.png",
        "images/galerie/Scene13.png",
        "images/galerie/Scene14.png",
        "images/galerie/Scene15.jpg",
        "images/galerie/Scene16.jpeg",
        "images/galerie/Scene17.jpeg",
        "images/galerie/Scene18.png",
        "images/galerie/Scene19.png",
        "images/galerie/Scene20.png",
        "images/galerie/Scene21.png",
        "images/galerie/Scene22.png",
        "images/galerie/Scene23.mp4",
        "images/galerie/Scène24.jpg",
        "images/galerie/Scene25.jpg",
        "images/galerie/Scene26.jpg",
        "images/galerie/Scene27.jpg",
        "images/galerie/Scene29.png",
        "images/galerie/Scene30.jpg",
        "images/galerie/Scene31.jpg",
        "images/galerie/Scene32.png",
        "images/galerie/Scene33.png",
        "images/galerie/Scene34.jpg"
    ]
};
