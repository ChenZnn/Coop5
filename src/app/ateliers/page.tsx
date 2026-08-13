import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/ateliers/Component";
import { getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "ateliers";
const FALLBACK_IMAGE = "/images/illustration-Attelier.png";
const MAX_SECONDARY_PHOTOS = 4;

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

export default async function AteliersPage() {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    notFound();
  }

  const ateliersContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  ateliersContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
    pin: { url: mediaUrl(page.introImage?.url) },
  });

  // shared.bloc-ecolocation — liste des ateliers, chacun avec ses vraies photos
  if (page.ateliers.length > 0) {
    ateliersContents.push({
      id: blockId++,
      __component: "shared.bloc-ecolocation",
      content: page.ateliers.map((atelier, index) => {
        const [main, ...secondary] = atelier.atelierPhotos;

        return {
          id: index + 1,
          title: atelier.title,
          subtitle: atelier.subtitle ?? "",
          description: atelier.description ?? "",
          images: {
            main: mediaUrl(main?.image?.url) || FALLBACK_IMAGE,
            secondary: secondary
              .slice(0, MAX_SECONDARY_PHOTOS)
              .map((photo) => mediaUrl(photo.image?.url)),
          },
        };
      }),
    });
  }

  // shared.bloc-faq
  if (page.faqItems.length > 0) {
    ateliersContents.push({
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
        {ateliersContents.map((component: any, index: number) => (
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
