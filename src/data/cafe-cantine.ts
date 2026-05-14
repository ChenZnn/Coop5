export const cafeCantineContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Café-Cantine",
    description: "Une cuisine du terroir, bio et locale, dans une ambiance chaleureuse et conviviale.",
    pin: { url: "/images/Restaurant.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-presentation-2",
    title: "Notre cuisine",
    description: "Des plats du jour préparés avec des produits locaux et de saison, directement issus de notre réseau de producteurs partenaires.",
    link: [
      { id: 1, content: "Réserver une table", link: "#contact" },
      { id: 2, content: "Voir le menu", link: "#menu" },
    ],
    gallery: [
      { id: 1, url: "/images/cafe-cantine/image-1.png", alternativeTitle: "Plat du jour" },
      { id: 2, url: "/images/cafe-cantine/image-2.png", alternativeTitle: "Ambiance" },
      { id: 3, url: "/images/cafe-cantine/image-3.png", alternativeTitle: "Desserts" },
      { id: 4, url: "/images/cafe-cantine/image-4.png", alternativeTitle: "Terrasse" },
    ],
  },
  {
    id: 3,
    __component: "shared.bloc-download",
    title: "Notre menu de la semaine",
    description: "Consultez notre menu hebdomadaire, renouvelé chaque lundi selon les arrivages.",
    button: { title: "Télécharger le menu", link: "/documents/menu.pdf" },
    picture: {
      url: "/images/cafe-cantine/Menu Image.png",
      alternativeText: "Menu de la semaine",
      width: 600,
      height: 800,
    },
  },
  {
    id: 4,
    __component: "shared.bloc-faq",
    title: "Informations pratiques",
    content: [
      {
        id: 1,
        title: "Quels sont les horaires du café-cantine ?",
        description: [{ children: [{ text: "Le café-cantine est ouvert du mardi au vendredi de 12h à 14h30 pour le déjeuner, et le vendredi soir de 18h à 21h." }] }],
      },
      {
        id: 2,
        title: "Faut-il réserver ?",
        description: [{ children: [{ text: "La réservation est conseillée pour les groupes de plus de 6 personnes. Pour les autres, nous accueillons sans réservation dans la limite des places disponibles." }] }],
      },
      {
        id: 3,
        title: "Proposez-vous des menus végétariens ?",
        description: [{ children: [{ text: "Oui, nous proposons toujours au moins un plat végétarien et un plat vegan chaque jour." }] }],
      },
    ],
  },
];
