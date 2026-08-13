"use client";

import SectionHero from "@/components/sectionHero";
import { ReactNode } from "react";
import FAQ from "../faq";
import Media from "./Media";
import DescriptionSection from "../descriptionSection";
import CommitmentSection from "./CommitmentSection";
import ImpactStats from "./impactStats";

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
  content: any;
  file: any;
  link: any;
  gallery: any;
  pin: any;
  button: any;
  picture: any;
  id: number;
  __component: string;
  title?: string | object;
  description?: string | object;
  text?: string;
  columns?: { id: number; title: string; description: string | object }[];
  lien?: { content?: string | object; url?: string };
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
  animations?: any[];
  pagination?: any;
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
      .map(item => {
        if (item.children) {
          // Joindre tous les fragments de texte dans ce paragraphe
          return item.children.map((child: any) => child.text || "").join("");
        }
        return "";
      })
      .filter(text => text) // Filtrer les paragraphes vides
      .join("\n"); // Joindre les paragraphes avec des sauts de ligne
  }
  if (value && typeof value === "object") return JSON.stringify(value);
  return "";
};

const getStrapiMedia = (url: string) => url || "";

const ContentRenderer = ({ component }: ContentRendererProps) => {
  console.log("Bloc download reçu :", component);
  switch (component.__component) {
    case "shared.bloc-introduction":
      return (
        <SectionHero
          key={component.id}
          title={safeString(component.title)}
          description={Array.isArray(component.description) ? renderDescription(component.description) : safeString(component.description)}
        />
      );
    case "shared.media":
      return (
        <Media
          key={component.id}
          title={safeString(component.title)}
          imageUrl={component.file?.url}
        />
      );
    case "shared.bloc-description":
      return (
        <DescriptionSection
          description={safeString(component.title)}
          text={component.text != null ? safeString(component.text) : undefined}
          label={component.lien?.content != null ? safeString(component.lien.content) : undefined}
          linkUrl={component.lien?.url != null ? safeString(component.lien.url) : undefined}
        />
      );
    case "shared.bloc-nos-engagements":
      return (
        <CommitmentSection
          title={(component.title as any)?.content}
          titleIcon={(component.title as any)?.icon}
          items={
            component.columns?.map((col: any) => ({
              text: col.description?.[0]?.children?.[0]?.text || "",
            })) ?? []
          }
        />
      );
    case "shared.bloc-statistiques":
      if (!component.Statistiques || component.Statistiques.length < 2)
        return null;

      return (
        <ImpactStats
          leftNumber={component.Statistiques?.[0]?.valeur}
          leftDescription={component.Statistiques?.[0]?.legende}
          rightNumber={component.Statistiques?.[1]?.valeur}
          rightDescription={component.Statistiques?.[1]?.legende}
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
