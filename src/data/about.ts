export const aboutContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Notre histoire",
    description: "La Coop 5pour100 est née de la volonté de citoyens engagés de créer un espace de vie coopératif, solidaire et durable.",
    pin: { url: "/images/image-about.png" },
  },
  {
    id: 2,
    __component: "shared.bloc-nos-engagements",
    title: { content: "Qui sommes-nous ?" },
    columns: [
      {
        id: 1,
        title: "Notre mission",
        description: [{ children: [{ text: "Proposer des alternatives durables et solidaires au quotidien, accessibles à tous les habitants." }] }],
      },
      {
        id: 2,
        title: "Participer autrement",
        description: [{ children: [{ text: "Chaque membre est acteur de la coopérative. Vous pouvez vous impliquer à votre rythme, selon vos envies." }] }],
      },
    ],
  },
  {
    id: 3,
    __component: "shared.bloc-description",
    title: "Un projet collectif en constante évolution",
    lien: { content: "Rejoignez l'aventure coopérative !" },
  },
  {
    id: 4,
    __component: "shared.bloc-statistiques",
    Statistiques: [
      { id: 1, legende: "membres actifs", valeur: "350+" },
      { id: 2, legende: "années d'existence", valeur: "5" },
      { id: 3, legende: "bénévoles impliqués", valeur: "80" },
    ],
  },
  {
    id: 5,
    __component: "shared.bloc-galerie",
    images: [
      { id: 1, url: "/images/image-about-01.png", alternativeTitle: "La Coop - vue 1" },
      { id: 2, url: "/images/image-about-02.png", alternativeTitle: "La Coop - vue 2" },
      { id: 3, url: "/images/image-about-03.png", alternativeTitle: "La Coop - vue 3" },
    ],
  },
];
