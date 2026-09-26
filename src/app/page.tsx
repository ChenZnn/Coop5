import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/index/Component";
import MainContent from "@/components/index/MainContent";
import ProductList from "@/components/actus/productList";
import { getArticles, getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "home";
const FALLBACK_COVER = "/images/actus/image.png";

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

export default async function Home() {
  const [page, articles] = await Promise.all([
    getPageBySlug(PAGE_SLUG),
    getArticles(),
  ]);

  if (!page) {
    notFound();
  }

  const homeContents: Array<Record<string, unknown>> = [];
  let blockId = 1;

  // shared.bloc-introduction — toujours affiché (bandeau d'en-tête de page)
  homeContents.push({
    id: blockId++,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
  });

  // Les 6 tuiles catégories (Ressourcerie/Épicerie/Animations/Ateliers/
  // Écolocation/Café-Cantine) sont figées en dur dans MainContent — elles
  // ne changent jamais et ne dépendent plus du CMS (plus de bloc
  // shared.block-services / page.serviceItems ici).

  // shared.bloc-nos-engagements — "découvrez nos engagements"
  if (page.engagements.length > 0) {
    homeContents.push({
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

  // shared.slider — carrousel "équipe engagée"
  if (page.galleryImages.length > 0) {
    homeContents.push({
      id: blockId++,
      __component: "shared.slider",
      files: page.galleryImages.map((item) => ({
        url: mediaUrl(item.image?.url),
        alternativeText: item.caption ?? "",
      })),
    });
  }

  // shared.bloc-description — bloc "Venez nous rendre visite" — un bloc
  // par élément de page.descriptionBlocks
  page.descriptionBlocks.forEach((block) => {
    homeContents.push({
      id: blockId++,
      __component: "shared.bloc-description",
      title: block.title ?? "",
      text: block.text ?? "",
      lien: block.linkLabel
        ? { content: block.linkLabel, url: block.linkUrl ?? undefined }
        : undefined,
    });
  });

  // shared.bloc-faq
  if (page.faqItems.length > 0) {
    homeContents.push({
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

  // "Les nouvelles de la Coop" — 4 articles les plus récents
  const latestArticles = [...articles]
    .sort((a, b) => {
      const dateA = new Date(a.publishedAt ?? a.createdAt).getTime();
      const dateB = new Date(b.publishedAt ?? b.createdAt).getTime();
      return dateB - dateA;
    })
    .slice(0, 4)
    .map((article) => ({
      id: article.slug,
      image: {
        src: mediaUrl(article.cover?.url) || FALLBACK_COVER,
        alt: article.cover?.alternativeText || article.title,
      },
      date: new Date(article.publishedAt ?? article.createdAt).toLocaleDateString(
        "fr-FR",
        { day: "numeric", month: "long", year: "numeric" }
      ),
      title: article.title,
      description: article.description ?? "",
      link: `/articles/${article.slug}`,
    }));

  // Le bloc d'introduction est toujours le premier de homeContents : on le
  // rend séparément pour pouvoir insérer les tuiles statiques juste après,
  // à la même position qu'occupait auparavant shared.block-services.
  const [introBlock, ...restBlocks] = homeContents;

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {introBlock && (
          <ContentRenderer
            key={`${introBlock.id}-0`}
            component={introBlock as any}
          />
        )}
        <MainContent />
        {restBlocks.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index + 1}`}
            component={component}
          />
        ))}
        {latestArticles.length > 0 && (
          <ProductList products={latestArticles} columns={4} />
        )}
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <Footer />
    </div>
  );
}
