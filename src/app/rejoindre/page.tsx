import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/rejoindre/Component";
import { getPageBySlug } from "@/lib/api";

const PAGE_SLUG = "rejoindre";

// Boutons de contact : décision produit — restent en dur, non pilotés par le back.
const CONTACT_BUTTONS_BLOCK = {
  id: 2,
  __component: "shared.bloc-bouton",
  title: "Prenons contact",
  buttons: [
    { id: 1, title: "Nous écrire", link: "mailto:contact@coop5pour100.com" },
    { id: 2, title: "Nous appeler", link: "tel:+33000000000" },
    { id: 3, title: "Vous engager", link: "#engagement" },
    { id: 4, title: "Nous soutenir", link: "#soutenir" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    return {};
  }

  return {
    title: page.seoTitle ?? page.name,
    ...(page.seoDescription ? { description: page.seoDescription } : {}),
  };
}

export default async function RejoindreHome() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const rejoindreContents: Array<Record<string, unknown>> = [];

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  rejoindreContents.push({
    id: 1,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
  });

  // shared.bloc-bouton — boutons de contact en dur (non branchés sur l'API)
  rejoindreContents.push(CONTACT_BUTTONS_BLOCK);

  // shared.bloc-nos-engagements — InfoSection attend toujours exactement
  // columns[0] et columns[1] (leftSection/bottomSection) sans garde interne :
  // on n'inclut le bloc que s'il y a au moins 2 engagements pour éviter un crash.
  if (page.engagements.length >= 2) {
    rejoindreContents.push({
      id: 3,
      __component: "shared.bloc-nos-engagements",
      title: { content: "Comment s'impliquer ?" },
      columns: page.engagements.map((engagement, index) => ({
        id: index + 1,
        title: engagement.title,
        description: [{ children: [{ text: engagement.description ?? "" }] }],
      })),
    });
  }

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {rejoindreContents.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index}`}
            component={component}
          />
        ))}
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <Footer />
    </div>
  );
}
