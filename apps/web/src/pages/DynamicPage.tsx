import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import api from "../lib/api";

interface PageBlock {
  id: string;
  type: 'hero' | 'text' | 'image' | 'products' | 'collections' | 'custom';
  data: any;
}

interface PageContent {
  blocks: PageBlock[];
}

interface SitePage {
  id: number;
  slug: string;
  nameTr: string;
  nameEn: string;
  contentTr: PageContent;
  contentEn: PageContent;
  isActive: number;
}

export default function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [page, setPage] = useState<SitePage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadPage();
  }, [slug, language]);

  const loadPage = async () => {
    try {
      const response = await api.get(`/api/pages/slug/${slug}`);
      setPage(response.data);
      setError(false);
    } catch (err) {
      console.error("Failed to load page:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const renderBlock = (block: PageBlock) => {
    switch (block.type) {
      case 'hero':
        return (
          <section
            key={block.id}
            className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
            style={{
              backgroundColor: block.data.backgroundColor || "#FDFCFB",
              backgroundImage: block.data.backgroundImage ? `url(${block.data.backgroundImage})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="container relative z-10 text-center px-4 py-24">
              {block.data.title && (
                <h1
                  className="text-5xl md:text-6xl font-serif font-light mb-6"
                  style={{ color: block.data.textColor || "#8B7355" }}
                >
                  {block.data.title}
                </h1>
              )}
              {block.data.subtitle && (
                <p
                  className="text-xl md:text-2xl mb-8"
                  style={{ color: block.data.textColor || "#8B7355" }}
                >
                  {block.data.subtitle}
                </p>
              )}
              {block.data.buttonText && block.data.buttonLink && (
                <a
                  href={block.data.buttonLink}
                  className="inline-block rounded-full px-8 py-4 text-white font-medium transition hover:opacity-90"
                  style={{ backgroundColor: block.data.textColor || "#8B7355" }}
                >
                  {block.data.buttonText}
                </a>
              )}
            </div>
          </section>
        );

      case 'text':
        return (
          <section key={block.id} className="py-16 bg-brand-beige">
            <div className="container px-4">
              <div
                className={`prose prose-lg max-w-none ${
                  block.data.alignment === 'center' ? 'text-center mx-auto max-w-3xl' :
                  block.data.alignment === 'right' ? 'text-right' : ''
                }`}
                dangerouslySetInnerHTML={{ __html: block.data.content || "" }}
              />
            </div>
          </section>
        );

      case 'image':
        return (
          <section key={block.id} className="py-16">
            <div className="container px-4">
              <figure className="max-w-4xl mx-auto">
                <img
                  src={block.data.url}
                  alt={block.data.alt || ""}
                  className="w-full rounded-3xl shadow-sm"
                />
                {block.data.caption && (
                  <figcaption className="mt-4 text-center text-sm text-brand-brown/60">
                    {block.data.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          </section>
        );

      case 'products':
        // Bu blok için ProductGrid component'i kullanılabilir
        return (
          <section key={block.id} className="py-16 bg-brand-beige">
            <div className="container px-4">
              {block.data.title && (
                <h2 className="text-3xl font-serif font-light text-brand-brown text-center mb-12">
                  {block.data.title}
                </h2>
              )}
              <p className="text-center text-brand-brown/60">
                {language === "tr" ? "Ürünler yükleniyor..." : "Loading products..."}
              </p>
            </div>
          </section>
        );

      case 'collections':
        return (
          <section key={block.id} className="py-16">
            <div className="container px-4">
              {block.data.title && (
                <h2 className="text-3xl font-serif font-light text-brand-brown text-center mb-12">
                  {block.data.title}
                </h2>
              )}
              <p className="text-center text-brand-brown/60">
                {language === "tr" ? "Koleksiyonlar yükleniyor..." : "Loading collections..."}
              </p>
            </div>
          </section>
        );

      case 'custom':
        return (
          <section key={block.id} dangerouslySetInnerHTML={{ __html: block.data.html || "" }} />
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-beige">
        <p className="text-brand-brown">
          {language === "tr" ? "Yükleniyor..." : "Loading..."}
        </p>
      </div>
    );
  }

  if (error || !page || page.isActive === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-beige">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-light text-brand-brown mb-4">
            {language === "tr" ? "Sayfa Bulunamadı" : "Page Not Found"}
          </h1>
          <p className="text-brand-brown/60 mb-8">
            {language === "tr" ? "Aradığınız sayfa mevcut değil." : "The page you're looking for doesn't exist."}
          </p>
          <a
            href="/"
            className="inline-block rounded-full bg-warm-500 px-8 py-3 text-white font-medium transition hover:bg-warm-600"
          >
            {language === "tr" ? "Ana Sayfaya Dön" : "Go Home"}
          </a>
        </div>
      </div>
    );
  }

  const content = language === "tr" ? page.contentTr : page.contentEn;

  return (
    <div className="min-h-screen">
      {content.blocks.map((block) => renderBlock(block))}
    </div>
  );
}
