export const actusContents = [
  {
    id: 1,
    __component: "shared.bloc-introduction",
    title: "Actualités",
    description: "Restez informés des dernières nouvelles de la Coop 5pour100.",
    pin: { url: "/images/actus/image.png" },
  },
];

export const articles = {
  products: [
    {
      id: "1",
      image: { src: "/images/actus/image-1.png", alt: "Ouverture de la nouvelle ressourcerie" },
      date: "15 janvier 2025",
      title: "Ouverture de notre nouvelle ressourcerie agrandie",
      description: "La Coop 5pour100 a inauguré son espace ressourcerie rénové avec une capacité doublée.",
      link: "/actus/ouverture-ressourcerie",
    },
    {
      id: "2",
      image: { src: "/images/actus/image-2.png", alt: "Atelier cuisine zéro déchet" },
      date: "8 février 2025",
      title: "Atelier cuisine zéro déchet – inscriptions ouvertes",
      description: "Apprenez à cuisiner sans gaspillage lors de notre prochain atelier participatif.",
      link: "/actus/atelier-cuisine-zero-dechet",
    },
    {
      id: "3",
      image: { src: "/images/actus/image-3.png", alt: "Bilan annuel 2024" },
      date: "3 mars 2025",
      title: "Bilan 2024 : une année record pour la Coop",
      description: "Retour sur une année extraordinaire avec 350 nouveaux membres et 12 nouveaux producteurs partenaires.",
      link: "/actus/bilan-2024",
    },
    {
      id: "4",
      image: { src: "/images/actus/image-4.png", alt: "Marché estival" },
      date: "20 mars 2025",
      title: "Marché estival : rejoignez-nous cet été",
      description: "La Coop organise son marché estival annuel avec producteurs locaux et artisans.",
      link: "/actus/marche-estival-2025",
    },
    {
      id: "5",
      image: { src: "/images/actus/image-5.png", alt: "Nouveaux producteurs" },
      date: "5 avril 2025",
      title: "Trois nouveaux producteurs rejoignent l'épicerie",
      description: "Découvrez les nouveaux partenaires locaux qui enrichissent notre offre alimentaire.",
      link: "/actus/nouveaux-producteurs-2025",
    },
    {
      id: "6",
      image: { src: "/images/actus/image-6.png", alt: "Assemblée générale" },
      date: "2 mai 2025",
      title: "Assemblée générale 2025 : les résultats",
      description: "Compte-rendu de notre assemblée générale annuelle et élection du nouveau conseil.",
      link: "/actus/assemblee-generale-2025",
    },
  ],
  pagination: {
    items: [{ number: "1", active: true }],
  },
};

export const articlesBySlug: Record<string, {
  title: string;
  description: Array<{ children: Array<{ text: string }> }>;
  cover: { data: { attributes: { url: string; alternativeText: string; caption: string } } };
  category: { data: { attributes: { name: string } } };
  createdAt: string;
}> = {
  "ouverture-ressourcerie": {
    title: "Ouverture de notre nouvelle ressourcerie agrandie",
    description: [
      { children: [{ text: "La Coop 5pour100 a inauguré samedi dernier son espace ressourcerie entièrement rénové." }] },
      { children: [{ text: "Avec une surface doublée, nous pouvons désormais accueillir encore plus d'objets et de visiteurs." }] },
      { children: [{ text: "Venez découvrir notre nouveau rayon mobilier, vaisselle et livres !" }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-1.png", alternativeText: "Ressourcerie", caption: "La nouvelle ressourcerie de la Coop" } } },
    category: { data: { attributes: { name: "Événements" } } },
    createdAt: "2025-01-15T09:00:00.000Z",
  },
  "atelier-cuisine-zero-dechet": {
    title: "Atelier cuisine zéro déchet – inscriptions ouvertes",
    description: [
      { children: [{ text: "Notre prochain atelier cuisine zéro déchet aura lieu le samedi 22 février à 14h." }] },
      { children: [{ text: "Au programme : techniques de conservation, utilisation des restes et recettes créatives." }] },
      { children: [{ text: "Inscriptions limitées à 15 personnes, réservez vite votre place !" }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-2.png", alternativeText: "Atelier cuisine", caption: "Atelier cuisine participatif" } } },
    category: { data: { attributes: { name: "Ateliers" } } },
    createdAt: "2025-02-08T09:00:00.000Z",
  },
  "bilan-2024": {
    title: "Bilan 2024 : une année record pour la Coop",
    description: [
      { children: [{ text: "L'année 2024 a été exceptionnelle pour la Coop 5pour100." }] },
      { children: [{ text: "Nous avons accueilli 350 nouveaux membres, portant notre total à plus de 1 200 coopérateurs." }] },
      { children: [{ text: "12 nouveaux producteurs locaux ont rejoint notre réseau, enrichissant notre offre alimentaire." }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-3.png", alternativeText: "Bilan 2024", caption: "Bilan annuel de la Coop" } } },
    category: { data: { attributes: { name: "Vie coopérative" } } },
    createdAt: "2025-03-03T09:00:00.000Z",
  },
  "marche-estival-2025": {
    title: "Marché estival : rejoignez-nous cet été",
    description: [
      { children: [{ text: "La Coop organise son marché estival annuel les 12 et 13 juillet 2025." }] },
      { children: [{ text: "Producteurs locaux, artisans, musique live et animations pour les enfants seront au rendez-vous." }] },
      { children: [{ text: "Entrée libre, venez nombreux !" }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-4.png", alternativeText: "Marché estival", caption: "Marché estival annuel" } } },
    category: { data: { attributes: { name: "Événements" } } },
    createdAt: "2025-03-20T09:00:00.000Z",
  },
  "nouveaux-producteurs-2025": {
    title: "Trois nouveaux producteurs rejoignent l'épicerie",
    description: [
      { children: [{ text: "Nous sommes ravis d'accueillir trois nouveaux producteurs locaux dans notre épicerie coopérative." }] },
      { children: [{ text: "La ferme des Deux Chênes pour les légumes, le Rucher du Vallon pour le miel, et Les Pâtes du Moulin pour les produits secs." }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-5.png", alternativeText: "Nouveaux producteurs", caption: "Nos nouveaux partenaires producteurs" } } },
    category: { data: { attributes: { name: "Épicerie" } } },
    createdAt: "2025-04-05T09:00:00.000Z",
  },
  "assemblee-generale-2025": {
    title: "Assemblée générale 2025 : les résultats",
    description: [
      { children: [{ text: "Notre assemblée générale annuelle s'est tenue le 28 avril 2025 en présence de 180 membres." }] },
      { children: [{ text: "Le nouveau conseil d'administration a été élu avec 12 membres bénévoles." }] },
      { children: [{ text: "Le rapport financier affiche un bilan positif pour la deuxième année consécutive." }] },
    ],
    cover: { data: { attributes: { url: "/images/actus/image-6.png", alternativeText: "Assemblée générale", caption: "AG 2025" } } },
    category: { data: { attributes: { name: "Vie coopérative" } } },
    createdAt: "2025-05-02T09:00:00.000Z",
  },
};
