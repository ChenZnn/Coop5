export const rejoindreContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Rejoindre la Coop",
    description: "Devenez membre et participez à la construction d'un projet coopératif, solidaire et durable.",
  },
  {
    id: 2,
    __component: "shared.bloc-bouton",
    title: "Prenons contact",
    buttons: [
      { id: 1, title: "Nous écrire", link: "mailto:contact@coop5pour100.com" },
      { id: 2, title: "Nous appeler", link: "tel:+33000000000" },
      { id: 3, title: "Vous engager", link: "#engagement" },
      { id: 4, title: "Nous soutenir", link: "#soutenir" },
    ],
  },
  {
    id: 3,
    __component: "shared.bloc-nos-engagements",
    title: { content: "Comment s'impliquer ?" },
    columns: [
      {
        id: 1,
        title: "Adhérer à la coopérative",
        description: [{ children: [{ text: "En adhérant, vous devenez sociétaire et participez aux décisions collectives lors des assemblées générales. Retrouvez le livret d'accueil ici." }] }],
      },
      {
        id: 2,
        title: "Devenir bénévole",
        description: [{ children: [{ text: "Proposez vos compétences et votre temps pour animer un atelier, aider à la ressourcerie ou participer aux événements." }] }],
      },
    ],
  },
];
