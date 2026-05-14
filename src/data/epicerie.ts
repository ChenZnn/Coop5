export const epicerieContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Épicerie coopérative",
    description: "Des produits locaux, biologiques et en vrac, à prix justes pour tous les membres.",
    pin: { url: "/images/Image-epicerie.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-description",
    title: "Une épicerie différente",
    lien: {
      content: "Découvrez nos producteurs partenaires et leurs engagements.",
    },
  },
  {
    id: 3,
    __component: "shared.gallery-slider",
    main_picture: { url: "/images/Frame38272/image1.png" },
    secondary_pictures: [
      { url: "/images/Frame38272/image2.png" },
      { url: "/images/Frame38272/image3.png" },
      { url: "/images/Frame38272/image4.png" },
      { url: "/images/Frame38272/image5.png" },
      { url: "/images/Frame38272/image6.png" },
    ],
  },
  {
    id: 4,
    __component: "shared.bloc-statistiques",
    Statistiques: [
      { id: 1, legende: "producteurs partenaires", valeur: "45" },
      { id: 2, legende: "références en rayon", valeur: "800+" },
      { id: 3, legende: "produits bio & locaux", valeur: "90%" },
    ],
  },
  {
    id: 5,
    __component: "shared.bloc-nos-engagements",
    title: { content: "Nos engagements épicerie" },
    columns: [
      {
        id: 1,
        title: "Prix équitables",
        description: [{ children: [{ text: "Nous rémunérons justement nos producteurs tout en maintenant des prix accessibles pour nos membres." }] }],
      },
      {
        id: 2,
        title: "Zéro emballage inutile",
        description: [{ children: [{ text: "Vente en vrac, emballages recyclables ou consignés : nous minimisons les déchets à chaque achat." }] }],
      },
      {
        id: 3,
        title: "Transparence totale",
        description: [{ children: [{ text: "Origine, mode de production, prix payé au producteur : toutes les informations sont disponibles en rayon." }] }],
      },
    ],
  },
  {
    id: 6,
    __component: "shared.bloc-faq",
    title: "Foire aux questions",
    content: [
      {
        id: 1,
        title: "L'épicerie est-elle réservée aux membres ?",
        description: [{ children: [{ text: "L'épicerie est accessible à tous, mais les membres bénéficient de tarifs préférentiels et de la possibilité de participer aux commandes groupées." }] }],
      },
      {
        id: 2,
        title: "Acceptez-vous les tickets restaurant ?",
        description: [{ children: [{ text: "Oui, nous acceptons les tickets restaurant et chèques déjeuner pour l'épicerie et le café-cantine." }] }],
      },
      {
        id: 3,
        title: "Proposez-vous des paniers de légumes ?",
        description: [{ children: [{ text: "Oui ! Nous proposons des paniers hebdomadaires de légumes de saison issus de nos producteurs partenaires. Commande avant le mercredi pour la semaine suivante." }] }],
      },
    ],
  },
];
