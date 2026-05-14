"use client";

import SectionHero from "@/components/sectionHero";
import { ReactNode } from "react";
import FAQ from "../faq";
import EventSection from "./eventSection";
import DescriptionSection from "../descriptionSection";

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
  subtitle: string;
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
          imageSrc={component.pin?.url}
        />
      );
    case "shared.bloc-ecolocation":
      return (
        <>
          {component.content?.map((component: any) => (
            <EventSection
              key={component.id}
              title={component.title || ""}
              description={component.subtitle}
              contact={component.description}
              images={{
                main: "/images/default-main.jpg", // À adapter selon la structure de ton API
                secondary: [
                  "/images/secondary1.jpg",
                  "/images/secondary2.jpg",
                  "/images/secondary3.jpg",
                  "/images/secondary4.jpg",
                ],
              }}
            />
          ))}
        </>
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
