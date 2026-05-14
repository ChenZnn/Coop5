import { notFound } from "next/navigation";
import DescriptionArticle from "@/components/actusArticles/descriptionArticle";
import NewsCard from "@/components/actusArticles/hautArticle";
import { articlesBySlug } from "@/data/actus";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(articlesBySlug).map((slug) => ({ slug }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articlesBySlug[slug];

  if (!article) {
    notFound();
  }

  const { title, description, cover, category, createdAt } = article;

  const descriptionText = description
    .map((para) => para.children.map((child) => child.text).join(" "))
    .join("\n");

  const formattedDate = new Date(createdAt).toLocaleDateString("fr-FR");

  return (
    <main className="flex flex-col items-center py-6 sm:py-10 px-4 sm:px-6">
      <NewsCard
        category={category.data.attributes.name}
        date={formattedDate}
        title={title}
        description={descriptionText}
        socialButtons={[
          {
            icon: "/icons/facebook.svg",
            alt: "Partager sur Facebook",
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              "/actus/" + slug
            )}`,
          },
          {
            icon: "/icons/link.svg",
            alt: "Copier le lien",
            url: "#",
          },
        ]}
        showShareLabel
      />

      <DescriptionArticle
        imageSrc={cover.data.attributes.url}
        imageAlt={cover.data.attributes.alternativeText || title}
        description={cover.data.attributes.caption}
      />
    </main>
  );
}
