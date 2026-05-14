"use client";
import parse from "html-react-parser";
import SectionHero from "@/components/sectionHero";
import { ReactNode } from "react";
import SectionTitleDown from "../SectionTitleDown";
import CommitmentSection from "./CommitmentSection";
import SectionTitle from "../sectionTitle";
import DescriptionSection from "../descriptionSection";
import FAQ from "../faq";
import MainContent from "./MainContent";
import NewsSection from "./newsSection";
import CommitmentBlock from "./CommitmentBlock";
import CommitmentImages from "./CommitmentImages";
import MapSection from "./MapSection";

interface StatItem {
  legende: string;
  valeur: string;
}

interface CommitmentItem {
  id: number;
  title: string;
  description: string;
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
  file: any;
  pin: any;
  files: any;
  content: any;
  commitments: CommitmentItem[] | undefined;
  smallOverlayImage: any;
  images: any;
  id: number;
  __component: string;
  title?: string | object;
  description?: string | object;
  columns?: { id: number; title: string; description: string | object }[];
  lien?: { content?: string | object; icon?: any };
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

const getStrapiMedia = (url: string | undefined) => url || "";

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
        />
      );
    case "shared.block-services":
      if (!component.content || !Array.isArray(component.content)) {
        return null;
      }

      const textBlocks = {
          ressourcerie: { title: "", description: "" },
          epicerie: { title: "", description: "" },
          animations: { title: "", description: "" },
          ateliers: { title: "", description: "" },
          ecolocation: { title: "", description: "" },
          cafeCantine: { title: "", description: "" },
        };

      component.content.forEach((item: any, index: number) => {
        const keys = Object.keys(textBlocks);
        if (index < keys.length) {
          textBlocks[keys[index] as keyof typeof textBlocks] = {
            title: item.title || "",
            description: item.description || "",
          };
        }
      });

      return <MainContent key={component.id} texts={textBlocks} />;
    case "shared.bloc-description":
      return (
        <SectionTitleDown
          key={component.id}
          title={safeString(component.title)}
          description={component.lien?.content != null ? safeString(component.lien.content) : undefined}
          iconSrc={component.lien?.icon ?? ""}
        />
      );
      case "shared.media":
        return (
          <MapSection 
            mapImage={{
              url: getStrapiMedia(component.file?.url)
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
    case "shared.slider":
      return (
        <section key={component.id}>
          <NewsSection
            images={
              Array.isArray(component.files)
                ? component.files.map((img: any) => ({
                    src: getStrapiMedia(img?.url),
                    alt: img?.alternativeText || "Image du slider",
                  }))
                : []
            }
            smallOverlayImage={
              component.smallOverlayImage
                ? {
                    src: getStrapiMedia(component.smallOverlayImage?.url),
                    alt:
                      component.smallOverlayImage?.alternativeText ||
                      "Image superposée",
                  }
                : undefined
            }
          />
        </section>
      );

    case "shared.bloc-habitude":
      const hasImages = component.content?.some((item: any) => item.file?.url);

      if (hasImages) {
        return (
          <CommitmentImages
            key={component.id}
            images={component.content.map((item: any) => ({
              url: getStrapiMedia(item.file?.url),
              alt: item.alternativeTitle || "",
            }))}
          />
        );
      }

      return <CommitmentBlock key={component.id} title={safeString(component.title)} />;
    case "shared.bloc-nos-engagements":
      return (
        <CommitmentSection
          key={component.id}
          title={
            typeof component.title === "object" && "content" in component.title
              ? (component.title as { content: string }).content
              : safeString(component.title)
          }
          commitments={
            component.columns?.map((col) => ({
              id: col.id,
              title: col.title,
              description: Array.isArray(col.description)
                ? col.description
                    .map((desc: any) =>
                      desc.children?.map((child: any) => child.text).join("")
                    )
                    .join("\n")
                : safeString(col.description),
            })) ?? []
          }
        />
      );

    default:
      return null;
  }
};

export default ContentRenderer;
