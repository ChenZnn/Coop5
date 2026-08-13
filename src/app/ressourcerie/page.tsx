import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/ressourcerie/Component";
import { getPageBySlug } from "@/lib/api";

const PAGE_SLUG = "ressourcerie";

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

export default async function RessourceriePage() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const ressourcerieContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  ressourcerieContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
  });

  // shared.bloc-description
  if (page.descriptionTitle || page.descriptionText || page.descriptionLinkLabel) {
    ressourcerieContents.push({
      id: blockId++,
      __component: "shared.bloc-description",
      title: page.descriptionTitle ?? "",
      text: page.descriptionText ?? "",
      lien: page.descriptionLinkLabel
        ? { content: page.descriptionLinkLabel, url: page.descriptionLinkUrl ?? undefined }
        : undefined,
    });
  }

  // shared.bloc-nos-engagements
  if (page.engagements.length > 0) {
    ressourcerieContents.push({
      id: blockId++,
      __component: "shared.bloc-nos-engagements",
      title: { content: "Notre démarche" },
      columns: page.engagements.map((engagement, index) => ({
        id: index + 1,
        title: engagement.title,
        description: [{ children: [{ text: engagement.description ?? "" }] }],
      })),
    });
  }

  // shared.bloc-statistiques (le composant n'affiche rien si moins de 2 items)
  if (page.statItems.length > 0) {
    ressourcerieContents.push({
      id: blockId++,
      __component: "shared.bloc-statistiques",
      Statistiques: page.statItems.map((item, index) => ({
        id: index + 1,
        legende: item.label ?? "",
        valeur: item.value,
      })),
    });
  }

  // shared.bloc-faq
  if (page.faqItems.length > 0) {
    ressourcerieContents.push({
      id: blockId++,
      __component: "shared.bloc-faq",
      title: "Foire aux questions",
      content: page.faqItems.map((item, index) => ({
        id: index + 1,
        title: item.question,
        description: [{ children: [{ text: item.answer ?? "" }] }],
      })),
    });
  }

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {ressourcerieContents.map((component: any, index: number) => (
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
