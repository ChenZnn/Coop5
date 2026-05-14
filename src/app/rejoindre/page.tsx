import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/rejoindre/Component";
import { rejoindreContents } from "@/data/rejoindre";

export default function RejoindreHome() {
  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {rejoindreContents.map((component: any, index: number) => (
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
