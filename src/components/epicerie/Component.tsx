"use client";

import SectionHero from "@/components/sectionHero";

import { ReactNode } from "react";
import SectionTitleDown from "../SectionTitleDown";
import Frame33 from "./Frame33";
import CommitmentSection from "./CommitmentSection";
import SectionTitle from "../sectionTitle";
import DescriptionSection from "../descriptionSection";
import FAQ from "../faq";
import Frame38272 from "./Frame38272";
import CarouselEpicerieLocal from "./Frame38272";
import Carousel from "./Carousel";

interface StatItem {
  legende: string;
  valeur: string;
}

interface InfoItem {
  title: string;
  description: ReactNode;
  arrow?: {
    src: string;
    alt?: string;
  };
  link?: string;
}

interface ComponentData {
  files: any;
  main_picture: any;
  secondary_pictures: any;
  url: any;
  fieldImage: any;
  gridImages: any;
  content: any;
  pin: any;
  id: number;
  __component: string;
  title?: string | object;
  description?: string | object;
  text?: string;
  columns?: { id: number; title: string; description: string | object }[];
  lien?: { content?: string | object; icon?: any; url?: string };
  Statistiques?: StatItem[];
  Infos?: InfoItem[];
  buttons?: { id: number; title: string; link?: string }[];
  topSection?: {
    leftImage?: string;
    leftTitle: string;
    leftSubtitle?: string;
    leftLink?: { text: string; url: string } | null;
    rightImage?: string;
    rightTitle: string;
  };
  bottomSection?: {
    image?: string;
    title: string;
    description: string;
  };
}

interface ContentRendererProps {
  component: ComponentData;
}

const renderDescription = (description: any) => {
  if (Array.isArray(description) && description[0]?.children?.[0]?.text) {
    return description[0].children[0].text;
  }
  return "";
};

const extractTextFromRichText = (richText: any[]): string => {
  return (
    richText
      ?.map((block) =>
        block.children?.map((child: any) => child.text).join(" ")
      )
      .join("\n") ?? ""
  );
};

const safeString = (value: any): string => {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    // Traiter chaque élément du tableau comme un paragraphe potentiel
    return value
      .map((item) => {
        if (item.children) {
          // Joindre tous les fragments de texte dans ce paragraphe
          return item.children.map((child: any) => child.text || "").join("");
        }
        return "";
      })
      .filter((text) => text) // Filtrer les paragraphes vides
      .join("\n"); // Joindre les paragraphes avec des sauts de ligne
  }
  if (value && typeof value === "object") return JSON.stringify(value);
  return "";
};

const ContentRenderer = ({ component }: ContentRendererProps) => {
  switch (component.__component) {
    case "shared.bloc-introduction":
      return (
        <SectionHero
          key={component.id}
          title={safeString(component.title)}
          description={
            Array.isArray(component.description)
              ? renderDescription(component.description)
              : safeString(component.description)
          }
          imageSrc={component.pin?.url}
        />
      );
    case "shared.bloc-description":
      // On ignore le bloc avec le titre "FAQ"
      if (component.title === "FAQ") return null;

      // Vérifier si le bloc a une description
      const hasLink = component.lien?.content;
      const hasText = component.text;

      // Utiliser SectionTitle si le bloc a une description ou un lien, sinon SectionTitleDown
      if (hasLink || hasText) {
        return (
          <DescriptionSection
            key={component.id}
            description={safeString(component.title)}
            text={component.text != null ? safeString(component.text) : undefined}
            label={component.lien?.content != null ? safeString(component.lien.content) : undefined}
            linkUrl={component.lien?.url != null ? safeString(component.lien.url) : undefined}
            iconSrc={component.lien?.icon ?? ""}
          />
        );
      } else {
        return <SectionTitleDown key={component.id} title={safeString(component.title)} />;
      }
      case "shared.gallery-slider":
        return (
          <CarouselEpicerieLocal
            gridImages={
              component.secondary_pictures?.map(
                (img: { url: any; }) => img.url
              ) || []
            }
            fieldImage={
              component.main_picture?.url ?? undefined
            }
          />
        );
      
      
    case "shared.bloc-statistiques":
      const items =
        component.Statistiques?.map((item: any) => ({
          id: String(item.id),
          title: item.legende.split(" & "), // ou `.split('\n')` si multilignes
          count: item.valeur,
        })) ?? [];

      return <Frame33 key={component.id} items={items} />;
    case "shared.bloc-nos-engagements":
      const commitments =
        component.columns?.map((col: any) =>
          extractTextFromRichText(col.description)
        ) ?? [];

      return (
        <CommitmentSection
          key={component.id}
          title={(component.title as any)?.content || ""}
          commitments={commitments}
        />
      );
    case "shared.bloc-faq":
      return (
        <section key={component.id}>
          <FAQ
            title={safeString(component.title)}
            items={component.content.map((item: any) => ({
              question: item.title,
              answer: extractTextFromRichText(item.description),
            }))}
          />
        </section>
      );
    default:
      return null;
  }
};

export default ContentRenderer;
