"use client";

import SectionHero from "@/components/sectionHero";
import ListAnimations from "./listAnimations";

import { ReactNode } from "react";
import DescriptionSection from "../descriptionSection";
import FAQ from "../faq";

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
  pin?: any;
  content?: any;
  id: number;
  __component: string;
  title?: string | object;
  description?: string | object;
  columns?: { id: number; title: string; description: string | object }[];
  lien?: { content?: string | object };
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

const ContentRenderer = ({ component, animations, pagination }: ContentRendererProps) => {
  switch (component.__component) {
    case "shared.bloc-introduction":
      return (
        <SectionHero
          key={component.id}
          title={safeString(component.title)}
          description={Array.isArray(component.description) ? renderDescription(component.description) : safeString(component.description)}
          imageSrc={component.pin?.url}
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
    case "shared.list-animations":
      return (
        <ListAnimations 
          key={component.id}
          animations={animations || []} 
          pagination={pagination || { items: [] }} 
        />
      );
    default:
      // Si nous avons des animations et que c'est le dernier composant, on affiche ListAnimations
      if (animations && pagination) {
        return (
          <ListAnimations 
            key={`animations-list-${component.id}`}
            animations={animations} 
            pagination={pagination} 
          />
        );
      }
      return null;
  }
};

export default ContentRenderer;
