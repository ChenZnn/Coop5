"use client";

import SectionHero from "@/components/sectionHero";
import { ReactNode } from "react";
import FAQ from "../faq";
import MenuSection from "./menuSection";
import EventSection from "./eventSection";
import { text } from "stream/consumers";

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
  link: any;
  gallery: any;
  pin: any;
  button: any;
  picture: any;
  content: any;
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

const ContentRenderer = ({ component }: ContentRendererProps) => {
  console.log("Bloc download reçu :", component);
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

    case "shared.bloc-presentation-2":
      // Extraire et structurer les données pour EventSection
      const contactLinks = component.link?.map((link: any) => ({
        text: link.content || "", // S'assurer que 'content' est toujours défini
        link: link.link || "#", // Par défaut, un lien "#" si pas de lien
        icon: link.icon?.url,
      }));

      const galleryImages = component.gallery?.map((image: any) => ({
        src: image.url || "",
        alt: image.alternativeTitle || "Image de la galerie",
      }));
      // Vérifier que component.description est bien un tableau

      return (
        <EventSection
          title={safeString(component.title)}
          description={safeString(component.description)}
          contactLinks={contactLinks || []}
          galleryImages={galleryImages || []}
        />
      );
    case "shared.bloc-download":
      console.log("Affichage MenuSection avec les données : ", component); // Log de données avant le retour
      return (
        <MenuSection
          key={component.id}
          title={safeString(component.title)}
          description={safeString(component.description)}
          buttonText={component.button?.title}
          buttonLink={component.button?.link ?? null}
          menuImage={{
            src: component.picture.url,
            alt: component.picture.alternativeText || "Illustration",
            width: component.picture.width,
            height: component.picture.height,
          }}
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
