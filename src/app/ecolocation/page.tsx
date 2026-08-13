import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/epicerie/Component";
import { getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "ecolocation";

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

export default async function EcolocationPage() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const ecolocationContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  ecolocationContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
    pin: { url: mediaUrl(page.introImage?.url) },
  });

  // shared.bloc-description
  if (page.descriptionTitle || page.descriptionText || page.descriptionLinkLabel) {
    ecolocationContents.push({
      id: blockId++,
      __component: "shared.bloc-description",
      title: page.descriptionTitle ?? "",
      text: page.descriptionText ?? "",
      lien: page.descriptionLinkLabel
        ? { content: page.descriptionLinkLabel, url: page.descriptionLinkUrl ?? undefined }
        : undefined,
    });
  }

  // shared.gallery-slider
  if (page.galleryImages.length > 0) {
    const [main, ...secondary] = page.galleryImages;
    ecolocationContents.push({
      id: blockId++,
      __component: "shared.gallery-slider",
      main_picture: { url: mediaUrl(main.image?.url) },
      secondary_pictures: secondary.map((item) => ({
        url: mediaUrl(item.image?.url),
      })),
    });
  }

  // shared.bloc-statistiques
  if (page.statItems.length > 0) {
    ecolocationContents.push({
      id: blockId++,
      __component: "shared.bloc-statistiques",
      Statistiques: page.statItems.map((item, index) => ({
        id: index + 1,
        legende: item.label ?? "",
        valeur: item.value,
      })),
    });
  }

  // shared.bloc-nos-engagements
  if (page.engagements.length > 0) {
    ecolocationContents.push({
      id: blockId++,
      __component: "shared.bloc-nos-engagements",
      title: { content: "Nos engagements" },
      columns: page.engagements.map((engagement, index) => ({
        id: index + 1,
        title: engagement.title,
        description: [{ children: [{ text: engagement.description ?? "" }] }],
      })),
    });
  }

  // shared.bloc-faq
  if (page.faqItems.length > 0) {
    ecolocationContents.push({
      id: blockId++,
      __component: "shared.bloc-faq",
      title: "Questions fréquentes",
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
        {ecolocationContents.map((component: any, index: number) => (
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
