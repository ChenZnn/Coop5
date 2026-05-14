import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/ressourcerie/Component";
import { ressourcerieContents } from "@/data/ressourcerie";

export default function RessourceriePage() {
  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {ressourcerieContents.map((component: any, index: number) => (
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
