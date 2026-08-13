import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/actus/Component";
import ProductList from "@/components/actus/productList";
import { actusContents } from "@/data/actus";
import { getArticles, mediaUrl } from "@/lib/api";

const FALLBACK_COVER = "/images/actus/image.png";

export default async function ActusPage() {
  const articles = await getArticles();

  const products = articles.map((article) => ({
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

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {actusContents.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index}`}
            component={component}
          />
        ))}
        <ProductList
          products={products}
          columns={3}
          className="my-custom-class"
        />
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <div className="mx-auto max-w-[1400px]">
        <Footer />
      </div>
    </div>
  );
}
