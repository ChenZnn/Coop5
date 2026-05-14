export const ecolocationContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Écolocation",
    description: "Louez du matériel écologique entre membres : moins d'achats, plus de partage.",
    pin: { url: "/images/illustration-Ecolocation.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-description",
    title: "Comment fonctionne l'écolocation ?",
    lien: {
      content: "Consultez le catalogue complet et réservez en ligne.",
    },
  },
  {
    id: 3,
    __component: "shared.bloc-statistiques",
    Statistiques: [
      { id: 1, legende: "objets disponibles à la location", valeur: "120+" },
      { id: 2, legende: "locations par mois en moyenne", valeur: "85" },
      { id: 3, legende: "kg de CO₂ économisés/an", valeur: "2 400" },
    ],
  },
  {
    id: 4,
    __component: "shared.bloc-faq",
    title: "Questions fréquentes",
    content: [
      {
        id: 1,
        title: "Quels types d'objets peut-on louer ?",
        description: [{ children: [{ text: "Outils de jardinage, matériel de bricolage, équipements de camping, vélos, tentes, appareils de cuisine, équipements pour bébé et bien plus encore." }] }],
      },
      {
        id: 2,
        title: "Quel est le tarif de location ?",
        description: [{ children: [{ text: "Les tarifs varient selon l'objet. La plupart des locations coûtent entre 2€ et 10€ par jour. Les membres bénéficient d'un tarif préférentiel." }] }],
      },
      {
        id: 3,
        title: "Comment réserver un objet ?",
        description: [{ children: [{ text: "La réservation se fait directement à l'accueil ou via notre formulaire en ligne. Un acompte est demandé à la réservation." }] }],
      },
    ],
  },
];
