export const homeContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Bienvenue à la Coop 5pour100",
    description: "Une coopérative citoyenne engagée pour un mode de vie durable, solidaire et local.",
  },
  {
    id: 2,
    __component: "shared.block-services",
    content: [
      { id: 1, title: "La Ressourcerie", description: "Donnez une seconde vie aux objets du quotidien." },
      { id: 2, title: "L'Épicerie", description: "Des produits locaux et biologiques à prix solidaires." },
      { id: 3, title: "Les Animations", description: "Des ateliers et événements pour toute la famille." },
      { id: 4, title: "Les Ateliers", description: "Apprenez, créez et partagez des savoir-faire." },
      { id: 5, title: "L'Écolocation", description: "Louez du matériel écologique entre voisins." },
      { id: 6, title: "Le Café-Cantine", description: "Mangez sain et local dans un cadre convivial." },
    ],
  },
  {
    id: 3,
    __component: "shared.bloc-nos-engagements",
    title: { content: "Nos engagements" },
    columns: [
      {
        id: 1,
        title: "Consommer autrement",
        description: "Nous proposons des alternatives concrètes à la consommation jetable.",
      },
      {
        id: 2,
        title: "Agir ensemble",
        description: "La coopérative est pilotée par ses membres pour ses membres.",
      },
      {
        id: 3,
        title: "Ancrage local",
        description: "Nous travaillons avec des producteurs et artisans de notre territoire.",
      },
    ],
  },
  {
    id: 4,
    __component: "shared.slider",
    files: [
      { url: "/images/About/News Image1.png", alternativeText: "Image 1" },
      { url: "/images/About/News Image2.png", alternativeText: "Image 2" },
      { url: "/images/About/News Image3.png", alternativeText: "Image 3" },
      { url: "/images/About/News Image4.png", alternativeText: "Image 4" },
    ],
    smallOverlayImage: { url: "/images/illu-xs-plus.png", alternativeText: "Illustration" },
  },
  {
    id: 5,
    __component: "shared.bloc-description",
    title: "Une coopérative pour tous",
    lien: { content: "Adhérez et participez à la vie de la coopérative !" },
  },
  {
    id: 6,
    __component: "shared.bloc-faq",
    title: "Questions fréquentes",
    content: [
      {
        id: 1,
        title: "Comment devenir membre ?",
        description: [{ children: [{ text: "Il suffit de remplir le formulaire d'adhésion en ligne ou directement à l'accueil et de payer la cotisation annuelle." }] }],
      },
      {
        id: 2,
        title: "Où est située la Coop ?",
        description: [{ children: [{ text: "La Coop 5pour100 est située au cœur de la ville. Retrouvez l'adresse exacte dans la section contact." }] }],
      },
      {
        id: 3,
        title: "Quels sont les horaires d'ouverture ?",
        description: [{ children: [{ text: "Nous sommes ouverts du mardi au samedi, de 10h à 19h." }] }],
      },
    ],
  },
];
