export const animationsContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Animations & Loisirs",
    description: "Des activités pour tous les âges, toute l'année.",
    pin: { url: "/images/image-Animations.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-faq",
    title: "Questions fréquentes",
    content: [
      {
        id: 1,
        title: "Comment s'inscrire à une animation ?",
        description: [{ children: [{ text: "Rendez-vous à l'accueil de la Coop ou contactez-nous par email pour vous inscrire à nos animations." }] }],
      },
      {
        id: 2,
        title: "Les animations sont-elles payantes ?",
        description: [{ children: [{ text: "La plupart de nos animations sont gratuites pour les membres. Certains ateliers spéciaux sont payants, le tarif est précisé dans le programme." }] }],
      },
      {
        id: 3,
        title: "Y a-t-il des activités pour les enfants ?",
        description: [{ children: [{ text: "Oui ! Nous proposons un programme spécial enfants avec des ateliers créatifs, des jeux coopératifs et des sorties nature." }] }],
      },
    ],
  },
];

export const entertainments = {
  entertainments: [
    {
      title: "Jeux de société coopératifs",
      image: { src: "/images/illustration-Animations.png", alt: "Jeux de société" },
      tags: [{ text: "Tout public" }, { text: "Gratuit" }, { text: "2h" }],
      description: "Venez découvrir une sélection de jeux de société coopératifs pour apprendre à jouer ensemble.",
      infoLink: "/animations/jeux-societe",
    },
    {
      title: "Atelier réparation vélos",
      image: { src: "/images/illustration-Animations.png", alt: "Réparation vélos" },
      tags: [{ text: "Adultes" }, { text: "5€" }, { text: "3h" }],
      description: "Apprenez les bases de l'entretien et de la réparation de vélos avec nos bénévoles mécaniciens.",
      infoLink: "/animations/reparation-velos",
    },
    {
      title: "Cinéma en plein air",
      image: { src: "/images/illustration-Animations.png", alt: "Cinéma plein air" },
      tags: [{ text: "Famille" }, { text: "Gratuit" }, { text: "2h30" }],
      description: "Projection de films engagés et documentaires dans notre cour intérieure, chaque premier vendredi du mois.",
      infoLink: "/animations/cinema-plein-air",
    },
    {
      title: "Initiation permaculture",
      image: { src: "/images/illustration-Animations.png", alt: "Permaculture" },
      tags: [{ text: "Adultes" }, { text: "8€" }, { text: "4h" }, { text: "12 pers. max" }],
      description: "Découvrez les principes de la permaculture et comment les appliquer dans votre jardin ou sur un balcon.",
      infoLink: "/animations/initiation-permaculture",
    },
    {
      title: "Troc de plantes",
      image: { src: "/images/illustration-Animations.png", alt: "Troc plantes" },
      tags: [{ text: "Tout public" }, { text: "Gratuit" }],
      description: "Échangez vos boutures, semences et plantes en pot lors de notre troc mensuel.",
      infoLink: "/animations/troc-plantes",
    },
  ],
  pagination: {
    items: [{ number: "1", active: true }],
  },
};
