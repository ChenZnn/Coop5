
import SectionHero from "@/components/sectionHero";
import CommitmentSection from "@/components/about/CommitmentSection";
import DescriptionSection from "@/components/descriptionSection";
import Frame38255 from "@/components/about/Frame38255";
import Frame38234 from "@/components/about/Frame38234";
import Frame38241 from "@/components/about/Frame38241";
import { ReactNode } from "react";

interface StatItem {
  legende: string;
  valeur: string;
}

interface Title {
  id: number;
  link: string;
  content: string;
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
  pin: any;
  images: any;
  id: number;
  __component: string;
  title?: string | object;
  description?: string | object;
  text?: string;
  columns?: { id: number; title: string; description: string | object }[];
  lien?: { content?: string | object; url?: string };
  Statistiques?: StatItem[];
  Infos?: InfoItem[];
}

interface ContentRendererProps {
  component: ComponentData;
}

interface Child {
  type: string;
  text: string;
}

const renderDescription = (description: any) => {
  if (Array.isArray(description)) {
    // Parcourir tous les paragraphes et joindre leur contenu avec des sauts de ligne
    return description
      .map(paragraph => {
        if (paragraph.children) {
          return paragraph.children.map((child: any) => child.text || "").join("");
        }
        return "";
      })
      .filter(text => text) // Filtrer les paragraphes vides
      .join("\n"); // Joindre les paragraphes avec des sauts de ligne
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
          description={Array.isArray(component.description) ? renderDescription(component.description) : safeString(component.description)}
          imageSrc={component.pin?.url}
        />
      );

    case "shared.bloc-nos-engagements":
      // Logique pour distinguer Frame38234 et CommitmentSection
      const isFrame38234 =
        component.columns?.length === 2 &&
        typeof component.columns?.[0]?.description === "object";

      if (isFrame38234) {
        return (
          <Frame38234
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
        );
      } else {
        return (
          <CommitmentSection
            key={component.id}
            sectionTitle={
              typeof component.title === "object" &&
              "content" in component.title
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
      }

    case "shared.bloc-description":
      return (
        <DescriptionSection
          key={component.id}
          description={safeString(component.title)}
          text={component.text != null ? safeString(component.text) : undefined}
          label={safeString(component.lien?.content)}
          linkUrl={component.lien?.url != null ? safeString(component.lien.url) : undefined}
          iconSrc="/images/Brand Assets Imagepeople.png"
        />
      );

    case "shared.bloc-statistiques":
      console.log(
        "Données reçues pour les statistiques : ",
        component.Statistiques
      );
      return (
        <Frame38255 key={component.id} stats={component.Statistiques || []} />
      );
      case "shared.bloc-galerie":
        if (component.images && component.images.length >= 3) {
          const [left, topRight, bottomRight] = component.images;
          return (
            <Frame38241
              key={component.id}
              leftImage={{
                src: left.url || `/uploads/${left.id}.jpg`, // adapte selon ton backend
                alt: left.alternativeTitle || "Image principale"
              }}
              rightImages={[
                {
                  src: topRight.url || `/uploads/${topRight.id}.jpg`,
                  alt: topRight.alternativeTitle || "Image en haut à droite"
                },
                {
                  src: bottomRight.url || `/uploads/${bottomRight.id}.jpg`,
                  alt: bottomRight.alternativeTitle || "Image en bas à droite"
                }
              ]}
            />
          );
        }
    default:
      return null;
  }
};

export default ContentRenderer;
