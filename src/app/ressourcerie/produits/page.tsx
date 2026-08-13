import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHero from "@/components/sectionHero";
import ProductsExplorer, {
  ALL_CATEGORIES_LABEL,
} from "@/components/ressourcerieProduits/productsExplorer";
import { getProducts } from "@/lib/api";

export default async function Home() {
  const products = await getProducts();

  const categoryNames = Array.from(
    new Set(
      products
        .map((product) => product.category?.name)
        .filter((name): name is string => Boolean(name))
    )
  );

  const categories = [ALL_CATEGORIES_LABEL, ...categoryNames];

  return (
    <div className="bg-white">
      <Navbar />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionHero
          title="Ressourcerie : nos derniers arrivages"
          description="Explorez nos nouvelles trouvailles : mobilier, accessoires et objets uniques, prêts à trouver une nouvelle vie !"
        />
      </div>

      <ProductsExplorer products={products} categories={categories} />

      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <Footer />
    </div>
  );
}
