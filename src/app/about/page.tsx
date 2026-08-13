import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import ContentRenderer from "@/components/about/Component";
import Footer from "@/components/footer";
import { getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "about";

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

export default async function AboutPage() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const aboutContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  aboutContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
    pin: { url: mediaUrl(page.introImage?.url) },
  });

  // shared.bloc-nos-engagements
  if (page.engagements.length > 0) {
    aboutContents.push({
      id: blockId++,
      __component: "shared.bloc-nos-engagements",
      title: { content: "Qui sommes-nous ?" },
      columns: page.engagements.map((engagement, index) => ({
        id: index + 1,
        title: engagement.title,
        description: [{ children: [{ text: engagement.description ?? "" }] }],
      })),
    });
  }

  // shared.bloc-description
  if (page.descriptionTitle || page.descriptionText || page.descriptionLinkLabel) {
    aboutContents.push({
      id: blockId++,
      __component: "shared.bloc-description",
      title: page.descriptionTitle ?? "",
      text: page.descriptionText ?? "",
      lien: page.descriptionLinkLabel
        ? { content: page.descriptionLinkLabel, url: page.descriptionLinkUrl ?? undefined }
        : undefined,
    });
  }

  // shared.bloc-statistiques
  if (page.statItems.length > 0) {
    aboutContents.push({
      id: blockId++,
      __component: "shared.bloc-statistiques",
      Statistiques: page.statItems.map((item, index) => ({
        id: index + 1,
        legende: item.label ?? "",
        valeur: item.value,
      })),
    });
  }

  // shared.bloc-galerie (nécessite au moins 3 images pour être rendu par le composant)
  if (page.galleryImages.length > 0) {
    aboutContents.push({
      id: blockId++,
      __component: "shared.bloc-galerie",
      images: page.galleryImages.map((item, index) => ({
        id: index + 1,
        url: mediaUrl(item.image?.url),
        alternativeTitle: item.caption ?? "",
      })),
    });
  }

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {aboutContents.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index}`}
            component={component}
          />
        ))}
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <div className="mx-auto max-w-[1400px]">
        <Footer />
      </div>
    </div>
  );
}
