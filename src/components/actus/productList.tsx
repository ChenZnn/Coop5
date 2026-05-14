import { FunctionComponent } from "react";
import Image from "next/image";
import Link from "next/link";

interface ProductItem {
  id: string;
  image: {
    src: string;
    alt: string;
  };
  date: string;
  title: string;
  description: string;
  link?: string;
}

interface ProductListProps {
  products: ProductItem[];
  columns?: number;
  className?: string;
}

const ProductList: FunctionComponent<ProductListProps> = ({
  products,
  columns = 3,
  className = ""
}) => {
  // On n'utilise plus directement le style.gridTemplateColumns
  // mais on s'appuie sur les classes Tailwind pour la grille responsive
  return (
    <div 
      className={`w-full relative grid gap-4 sm:gap-6 md:gap-8 py-8 md:py-16 px-4 sm:px-6 md:px-8 lg:px-0 box-border max-w-[1400px] text-left text-base text-neutral-500 font-poppins
      grid-cols-1 sm:grid-cols-2 ${columns >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} ${columns >= 4 ? 'xl:grid-cols-4' : ''} ${className}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

const ProductCard: FunctionComponent<{ product: ProductItem }> = ({ product }) => {
  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (product.link) {

      const formattedLink = `/actus/${product.link.replace(/^\/articles\//, '')}`;

      return (
        <Link href={formattedLink} className="w-full rounded-lg overflow-hidden flex flex-col items-start justify-start gap-2 transition-transform hover:scale-[1.02]">
          {children}
        </Link>
      );
    }
    return (
      <div className="w-full rounded-lg overflow-hidden flex flex-col items-start justify-start gap-2">
        {children}
      </div>
    );
  };

  return (
    <CardWrapper>
      {/* Image - Utilisez un conteneur à ratio fixe pour les images */}
      <div className="w-full aspect-[4/3] relative rounded-lg overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          alt={product.image.alt}
          src={product.image.src}
        />
      </div>

      {/* Date */}
      <div className="w-full flex flex-row items-start justify-start mt-2">
        <div className="relative leading-[20px] text-sm">{product.date}</div>
      </div>

      {/* Title */}
      <div className="relative text-base sm:text-lg md:text-xl leading-tight md:leading-[34px] text-black">
        {product.title}
      </div>

      {/* Description */}
      <div className="w-full flex flex-row items-start justify-start text-xs sm:text-sm text-neutral-400">
        <div className="flex-1 relative leading-[20px] sm:leading-[22px] flex items-center overflow-hidden text-ellipsis line-clamp-2">
          {product.description}
        </div>
      </div>
    </CardWrapper>
  );
};

export default ProductList;
