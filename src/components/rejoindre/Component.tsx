"use client";

import SectionHero from "@/components/sectionHero";
import Frame38228 from "./frame38228";
import InfoSection from "./infoSection";
import { ReactNode } from "react";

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
}

const renderDescription = (description: any) => {
  if (Array.isArray(description) && description[0]?.children?.[0]?.text) {
    return description[0].children[0].text;
  }
  return "";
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

const ContentRenderer = ({ component }: ContentRendererProps) => {
  switch (component.__component) {
    case "shared.bloc-introduction":
      return (
        <SectionHero
          key={component.id}
          title={safeString(component.title)}
          description={safeString(component.description)}
        />
      );
      
    case "shared.bloc-bouton":
      const defaultIcons = [
        "/images/rejoindre/mail.svg",
        "/images/rejoindre/phone.svg",
        "/images/rejoindre/handShake.svg",
        "/images/rejoindre/heart.svg",
      ];

      const defaultColor = "#0F9444";

      const mappedButtons = (component.buttons || []).map((btn, index) => ({
        label: btn.title,
        icon: defaultIcons[index] || "/images/rejoindre/mail.svg",
        color: defaultColor,
        link: btn.link || "#",
        newTab: false,
      }));

      return (
        <Frame38228
          key={component.id}
          title={safeString(component.title)}
          buttons={mappedButtons}
        />
      );
      case "shared.bloc-nos-engagements":
        return(
          <InfoSection
          key={component.id}
          leftSection={{
            title: component.columns?.[0]?.title ?? "",
            description: renderDescription(
              component.columns?.[0].description
            ),
            arrow: {
              src: "/images/Arrow 3.png",
              alt: "Arrow",
            },
          }}
          rightSection={{
            title:
              component.title &&
              typeof component.title === "object" &&
              "content" in component.title
                ? (component.title as { content: string }).content
                : safeString(component.title),
            icon: {
              src: "/images/BrandAssetsImage.png",
              alt: "Icon",
            },
          }}
          bottomSection={{
            title: component.columns?.[1]?.title ?? "",
            description: renderDescription(
              component.columns?.[1].description
            ),
            arrow: {
              src: "/images/Arrow 3.png",
              alt: "Arrow",
            },
          }}
        />
        )
    default:
      return null;
  }
};

export default ContentRenderer;
