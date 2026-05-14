import Navbar from "@/components/navbar";
import ContentRenderer from "@/components/about/Component";
import Footer from "@/components/footer";
import { aboutContents } from "@/data/about";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {aboutContents.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index}`}
            component={component}
          />
        ))}
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <div className="mx-auto max-w-[1400px]">
        <Footer />
      </div>
    </div>
  );
}
