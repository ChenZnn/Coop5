import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContentRenderer from "@/components/animations/Component";
import { getAnimations, getPageBySlug, mediaUrl } from "@/lib/api";

const PAGE_SLUG = "animations";
const FALLBACK_IMAGE = "/images/illustration-Animations.png";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug(PAGE_SLUG);

  if (!page) {
    return {};
  }

  return {
    title: page.seoTitle ?? page.name,
    ...(page.seoDescription ? { description: page.seoDescription } : {}),
  };
}

export default async function AnimationsPage() {
  const [page, animations] = await Promise.all([
    getPageBySlug(PAGE_SLUG),
    getAnimations(),
  ]);

  if (!page) {
    notFound();
  }

  const introComponent = {
    id: 1,
    __component: "shared.bloc-introduction",
    title: page.introTitle ?? "",
    description: page.introDescription ?? "",
    pin: { url: mediaUrl(page.introImage?.url) },
  };

  const faqComponent =
    page.faqItems.length > 0
      ? {
          id: 2,
          __component: "shared.bloc-faq",
          title: "Questions fréquentes",
          content: page.faqItems.map((item, index) => ({
            id: index + 1,
            title: item.question,
            description: [{ children: [{ text: item.answer ?? "" }] }],
          })),
        }
      : null;

  const animationItems = animations.map((animation) => ({
    title: animation.title,
    image: {
      src: mediaUrl(animation.image?.url) || FALLBACK_IMAGE,
      alt: animation.image?.alternativeText || animation.title,
    },
    tags: animation.tags.map((tag) => ({ text: tag })),
    description: animation.description ?? "",
    infoLink: animation.infoLink ?? undefined,
  }));

  const pagination = { items: [{ number: "1", active: true }] };

  return (
    <div className="bg-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px]">
        <ContentRenderer component={introComponent} />

        <ContentRenderer
          key="animations-section"
          component={{ __component: "shared.list-animations", id: 9999 }}
          animations={animationItems}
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
