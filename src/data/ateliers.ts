export const ateliersContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Ateliers",
    description: "Des espaces de création, d'apprentissage et de partage animés par nos bénévoles.",
    pin: { url: "/images/illustration-Attelier.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-ecolocation",
    content: [
      {
        id: 1,
        title: "Couture & Upcycling",
        subtitle: "Donnez une seconde vie à vos vêtements",
        description: "Machines à coudre, tissus et accessoires à disposition. Nos bénévoles couturières vous guident.",
      },
      {
        id: 2,
        title: "Bricolage & Réparation",
        subtitle: "Réparez plutôt que jeter",
        description: "Atelier outillé pour réparer vos objets du quotidien, animé par des bénévoles passionnés.",
      },
      {
        id: 3,
        title: "Poterie & Céramique",
        subtitle: "Créez avec la terre",
        description: "Tour de potier, four à céramique et argile disponibles pour les membres. Cours réguliers.",
      },
    ],
  },
  {
    id: 3,
    __component: "shared.bloc-faq",
    title: "Questions fréquentes",
    content: [
      {
        id: 1,
        title: "Faut-il être membre pour accéder aux ateliers ?",
        description: [{ children: [{ text: "Oui, les ateliers sont réservés aux membres de la coopérative. L'adhésion annuelle vous donne accès à l'ensemble de nos espaces." }] }],
      },
      {
        id: 2,
        title: "Puis-je emprunter des outils ?",
        description: [{ children: [{ text: "Les outils sont utilisables sur place pendant les créneaux d'atelier. Certains matériaux peuvent être empruntés via notre service d'écolocation." }] }],
      },
      {
        id: 3,
        title: "Comment proposer un atelier ?",
        description: [{ children: [{ text: "Tout membre peut proposer d'animer un atelier ! Contactez-nous par email avec votre projet et nous étudierons votre proposition." }] }],
      },
    ],
  },
];
