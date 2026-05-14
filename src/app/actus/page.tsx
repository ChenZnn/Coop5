import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/actus/Component";
import ProductList from "@/components/actus/productList";
import { actusContents, articles } from "@/data/actus";

export default function ActusPage() {
  const { products, pagination } = articles;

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
