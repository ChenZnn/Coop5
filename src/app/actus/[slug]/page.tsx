import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import DescriptionArticle from "@/components/actusArticles/descriptionArticle";
import NewsCard from "@/components/actusArticles/hautArticle";
import { getArticleBySlug, getArticles, mediaUrl } from "@/lib/api";

const FALLBACK_COVER = "/images/actus/image.png";

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p",
    "br",
    "strong",
    "em",
    "u",
    "h1",
    "h2",
    "h3",
    "h4",
    "ul",
    "ol",
    "li",
    "a",
    "blockquote",
  ],
  allowedAttributes: {
    a: ["href"],
  },
};

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getArticles();

  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const formattedDate = new Date(
    article.publishedAt ?? article.createdAt
  ).toLocaleDateString("fr-FR");

  const sanitizedBody = article.body
    ? sanitizeHtml(article.body, SANITIZE_OPTIONS)
    : "";

  return (
    <main className="flex flex-col items-center py-6 sm:py-10 px-4 sm:px-6">
      <NewsCard
        category={article.category?.name ?? ""}
        date={formattedDate}
        title={article.title}
        description={article.description ?? ""}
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
        imageSrc={mediaUrl(article.cover?.url) || FALLBACK_COVER}
        imageAlt={article.cover?.alternativeText || article.title}
        description={article.coverCaption ?? article.cover?.caption ?? ""}
      />

      {sanitizedBody && (
        <div
          className="w-full max-w-[900px] text-left font-poppins text-[16px] leading-[26px] text-[#1d1d1f]
            [&_p]:mb-4 [&_h1]:text-2xl [&_h1]:font-medium [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:mb-3
            [&_h3]:text-lg [&_h3]:font-medium [&_h3]:mb-3 [&_h4]:text-base [&_h4]:font-medium [&_h4]:mb-3
            [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_li]:mb-1
            [&_a]:underline [&_a]:text-[#1d1d1f] [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:mb-4"
          dangerouslySetInnerHTML={{ __html: sanitizedBody }}
        />
      )}
    </main>
  );
}
