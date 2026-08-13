import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/cafe-cantine/Component";
import { getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "cafe-cantine";
const FALLBACK_MENU_IMAGE = "/images/cafe-cantine/Menu Image.png";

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

export default async function CafeCantinePage() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const cafeCantineContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  cafeCantineContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
    pin: { url: mediaUrl(page.introImage?.url) },
  });

  // shared.bloc-presentation-2 — bloc spécifique à cette page : fusionne
  // description (title/description/lien) et galerie en un seul bloc.
  if (
    page.descriptionTitle ||
    page.descriptionText ||
    page.galleryImages.length > 0
  ) {
    cafeCantineContents.push({
      id: blockId++,
      __component: "shared.bloc-presentation-2",
      title: page.descriptionTitle ?? "",
      description: page.descriptionText ?? "",
      link: page.descriptionLinkLabel
        ? [
            {
              id: 1,
              content: page.descriptionLinkLabel,
              link: page.descriptionLinkUrl ?? "#",
            },
          ]
        : [],
      gallery: page.galleryImages.map((item, index) => ({
        id: index + 1,
        url: mediaUrl(item.image?.url),
        alternativeTitle: item.caption ?? "",
      })),
    });
  }

  // shared.bloc-download — PageDocument ne fournit que {title, url},
  // sans titre/description de section ni image de vignette (cf. résumé).
  if (page.documents.length > 0) {
    const document = page.documents[0];

    cafeCantineContents.push({
      id: blockId++,
      __component: "shared.bloc-download",
      title: "Notre menu de la semaine",
      description:
        "Consultez notre menu hebdomadaire, renouvelé chaque lundi selon les arrivages.",
      button: {
        title: document.title,
        link: mediaUrl(document.url),
      },
      picture: {
        url: FALLBACK_MENU_IMAGE,
        alternativeText: document.title,
      },
    });
  }

  // shared.bloc-faq
  if (page.faqItems.length > 0) {
    cafeCantineContents.push({
      id: blockId++,
      __component: "shared.bloc-faq",
      title: "Informations pratiques",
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
        {cafeCantineContents.map((component: any, index: number) => (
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
