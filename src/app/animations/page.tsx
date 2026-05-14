import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/animations/Component";
import { animationsContents, entertainments } from "@/data/animations";

export default function AnimationsPage() {
  const { entertainments: entertainmentList, pagination } = entertainments;

  const faqComponent = animationsContents.find(
    (c: any) => c.__component === "shared.bloc-faq"
  );
  const otherComponents = animationsContents.filter(
    (c: any) => c.__component !== "shared.bloc-faq"
  );

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        {otherComponents.map((component: any, index: number) => (
          <ContentRenderer
            key={`${component.id}-${index}`}
            component={component}
          />
        ))}

        <ContentRenderer
          key="animations-section"
          component={{ __component: "shared.list-animations", id: 9999 }}
          animations={entertainmentList}
          pagination={pagination}
        />

        {faqComponent && (
          <ContentRenderer
            key={`faq-${faqComponent.id}`}
            component={faqComponent}
          />
        )}
      </div>
      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <Footer />
    </div>
  );
}
