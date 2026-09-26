export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function mediaUrl(path: string | null | undefined): string {
  if (!path) {
    return "";
  }

  return `${API_URL}${path}`;
}

export interface ArticleMedia {
  url: string;
  alternativeText: string | null;
  caption: string | null;
}

export interface ArticleCategory {
  name: string;
}

export interface Article {
  title: string;
  slug: string;
  description: string | null;
  body: string | null;
  coverCaption: string | null;
  createdAt: string;
  publishedAt: string | null;
  cover: ArticleMedia | null;
  category: ArticleCategory | null;
}

export async function getArticles(): Promise<Article[]> {
  const response = await fetch(`${API_URL}/api/articles`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch articles: ${response.status}`);
  }

  return response.json();
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const response = await fetch(
    `${API_URL}/api/articles?slug=${encodeURIComponent(slug)}`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch article "${slug}": ${response.status}`);
  }

  const articles: Article[] = await response.json();

  return articles[0] ?? null;
}

export interface ProductMedia {
  url: string;
  alternativeText: string | null;
}

export interface ProductCategory {
  name: string;
}

export interface Product {
  name: string;
  description: string | null;
  available: boolean;
  image: ProductMedia | null;
  category: ProductCategory | null;
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/api/ressourcerie_products`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
}

export interface AnimationMedia {
  url: string;
  alternativeText: string | null;
}

export interface Animation {
  title: string;
  description: string | null;
  infoLink: string | null;
  tags: string[];
  image: AnimationMedia | null;
}

export async function getAnimations(): Promise<Animation[]> {
  const response = await fetch(`${API_URL}/api/animations`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch animations: ${response.status}`);
  }

  return response.json();
}

export interface PageImage {
  url: string;
  alternativeText?: string | null;
}

export interface PageFaqItem {
  question: string;
  answer: string;
}

export interface PageStatItem {
  label: string;
  value: string;
}

export interface PageEngagement {
  title: string;
  description: string | null;
  icon: { url: string } | null;
}

export interface PageGalleryImage {
  image: { url: string } | null;
  caption: string | null;
}

export interface PageServiceItem {
  title: string;
  description: string | null;
  icon: { url: string } | null;
}

export interface PageAtelierPhoto {
  image: { url: string } | null;
  caption: string | null;
}

export interface PageAtelier {
  title: string;
  subtitle: string | null;
  description: string | null;
  atelierPhotos: PageAtelierPhoto[];
}

export interface PageDocument {
  title: string;
  url: string;
}

export interface DescriptionBlock {
  title?: string;
  text?: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface Page {
  slug: string;
  name: string;
  seoTitle: string | null;
  seoDescription: string | null;
  introTitle: string | null;
  introDescription: string | null;
  introImage: PageImage | null;
  descriptionBlocks: DescriptionBlock[];
  faqItems: PageFaqItem[];
  statItems: PageStatItem[];
  engagements: PageEngagement[];
  galleryImages: PageGalleryImage[];
  serviceItems: PageServiceItem[];
  ateliers: PageAtelier[];
  documents: PageDocument[];
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const response = await fetch(
    `${API_URL}/api/pages/${encodeURIComponent(slug)}`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch page "${slug}": ${response.status}`);
  }

  return response.json();
}
