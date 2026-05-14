export const ressourcerieContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "La Ressourcerie",
    description: "Collecte, tri, réparation et revente d'objets de seconde main pour lutter contre le gaspillage.",
  },
  {
    id: 2,
    __component: "shared.media",
    title: "Notre espace",
    file: { url: "/images/ressourcerie/Hero Image.png" },
  },
  {
    id: 3,
    __component: "shared.bloc-description",
    title: "Donnez une seconde vie à vos objets",
    lien: {
      content: "Apportez vos objets ou venez chiner parmi nos arrivages du moment.",
    },
  },
  {
    id: 4,
    __component: "shared.bloc-nos-engagements",
    title: { content: "Notre démarche", icon: "/images/Brand Assets ImageProduit.png" },
    columns: [
      {
        id: 1,
        title: "Collecte responsable",
        description: [{ children: [{ text: "Nous collectons les objets déposés par les habitants et les entreprises locales." }] }],
      },
      {
        id: 2,
        title: "Tri & réparation",
        description: [{ children: [{ text: "Nos bénévoles trient, nettoient et réparent les objets avant de les remettre en vente." }] }],
      },
      {
        id: 3,
        title: "Revente solidaire",
        description: [{ children: [{ text: "Les objets sont vendus à prix doux, avec des tarifs encore réduits pour les bénéficiaires de minima sociaux." }] }],
      },
    ],
  },
  {
    id: 5,
    __component: "shared.bloc-statistiques",
    Statistiques: [
      { id: 1, legende: "tonnes d'objets détournées de la décharge par an", valeur: "12" },
      { id: 2, legende: "objets remis en vente chaque mois", valeur: "500+" },
    ],
  },
  {
    id: 6,
    __component: "shared.bloc-faq",
    title: "Foire aux questions",
    content: [
      {
        id: 1,
        title: "Quels objets acceptez-vous ?",
        description: [{ children: [{ text: "Vêtements, livres, vaisselle, électroménager en état de marche, meubles, jouets, outils, etc. Nous n'acceptons pas les matelas, les téléviseurs cathodiques ni les objets dangereux." }] }],
      },
      {
        id: 2,
        title: "Comment apporter des objets ?",
        description: [{ children: [{ text: "Vous pouvez déposer vos objets directement à la ressourcerie pendant les heures d'ouverture. Pour les gros volumes, contactez-nous pour organiser un enlèvement." }] }],
      },
      {
        id: 3,
        title: "Les objets sont-ils garantis ?",
        description: [{ children: [{ text: "Tous les objets électriques sont testés avant mise en vente. Pour le mobilier et les autres articles, nous précisons leur état sur les étiquettes." }] }],
      },
    ],
  },
];
