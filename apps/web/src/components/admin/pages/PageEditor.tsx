import { useState, useEffect } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { Save, X, Plus } from "lucide-react";
import api from "../../../lib/api";
import BlockEditor from "./BlockEditor";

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

interface Props {
  page: SitePage | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function PageEditor({ page, onSave, onCancel }: Props) {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    slug: page?.slug || "",
    nameTr: page?.nameTr || "",
    nameEn: page?.nameEn || "",
    contentTr: page?.contentTr || { blocks: [] },
    contentEn: page?.contentEn || { blocks: [] },
    isActive: page?.isActive || 1,
  });
  const [saving, setSaving] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState<"tr" | "en">("tr");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (page) {
        await api.put(`/api/pages/${page.id}`, formData);
      } else {
        await api.post("/api/pages", formData);
      }
      onSave();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to save page");
    } finally {
      setSaving(false);
    }
  };

  const addBlock = (type: PageBlock['type']) => {
    const newBlock: PageBlock = {
      id: Date.now().toString(),
      type,
      data: getDefaultBlockData(type),
    };

    if (activeLanguage === "tr") {
      setFormData({
        ...formData,
        contentTr: {
          blocks: [...formData.contentTr.blocks, newBlock],
        },
      });
    } else {
      setFormData({
        ...formData,
        contentEn: {
          blocks: [...formData.contentEn.blocks, newBlock],
        },
      });
    }
  };

  const updateBlock = (blockId: string, data: any) => {
    if (activeLanguage === "tr") {
      setFormData({
        ...formData,
        contentTr: {
          blocks: formData.contentTr.blocks.map((block) =>
            block.id === blockId ? { ...block, data } : block
          ),
        },
      });
    } else {
      setFormData({
        ...formData,
        contentEn: {
          blocks: formData.contentEn.blocks.map((block) =>
            block.id === blockId ? { ...block, data } : block
          ),
        },
      });
    }
  };

  const deleteBlock = (blockId: string) => {
    if (activeLanguage === "tr") {
      setFormData({
        ...formData,
        contentTr: {
          blocks: formData.contentTr.blocks.filter((block) => block.id !== blockId),
        },
      });
    } else {
      setFormData({
        ...formData,
        contentEn: {
          blocks: formData.contentEn.blocks.filter((block) => block.id !== blockId),
        },
      });
    }
  };

  const moveBlock = (blockId: string, direction: 'up' | 'down') => {
    const blocks = activeLanguage === "tr" ? formData.contentTr.blocks : formData.contentEn.blocks;
    const index = blocks.findIndex((b) => b.id === blockId);
    
    if (direction === 'up' && index > 0) {
      const newBlocks = [...blocks];
      [newBlocks[index - 1], newBlocks[index]] = [newBlocks[index], newBlocks[index - 1]];
      
      if (activeLanguage === "tr") {
        setFormData({ ...formData, contentTr: { blocks: newBlocks } });
      } else {
        setFormData({ ...formData, contentEn: { blocks: newBlocks } });
      }
    } else if (direction === 'down' && index < blocks.length - 1) {
      const newBlocks = [...blocks];
      [newBlocks[index], newBlocks[index + 1]] = [newBlocks[index + 1], newBlocks[index]];
      
      if (activeLanguage === "tr") {
        setFormData({ ...formData, contentTr: { blocks: newBlocks } });
      } else {
        setFormData({ ...formData, contentEn: { blocks: newBlocks } });
      }
    }
  };

  const getDefaultBlockData = (type: PageBlock['type']) => {
    switch (type) {
      case 'hero':
        return { title: '', subtitle: '', backgroundImage: '', backgroundColor: '#FDFCFB', textColor: '#8B7355' };
      case 'text':
        return { content: '', alignment: 'left' };
      case 'image':
        return { url: '', alt: '', caption: '' };
      case 'products':
        return { title: '', featured: true, limit: 6 };
      case 'collections':
        return { title: '' };
      case 'custom':
        return { html: '' };
      default:
        return {};
    }
  };

  const currentBlocks = activeLanguage === "tr" ? formData.contentTr.blocks : formData.contentEn.blocks;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif font-light text-brand-brown">
          {page ? (language === "tr" ? "Sayfa Düzenle" : "Edit Page") : (language === "tr" ? "Yeni Sayfa" : "New Page")}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 rounded-full border border-warm-500 px-6 py-3 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
          >
            <X size={16} />
            {language === "tr" ? "İptal" : "Cancel"}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-warm-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-warm-600 disabled:bg-warm-300"
          >
            <Save size={16} />
            {saving ? (language === "tr" ? "Kaydediliyor..." : "Saving...") : (language === "tr" ? "Kaydet" : "Save")}
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Slug (URL)" : "Slug (URL)"}
            </label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              placeholder="about-us"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Durum" : "Status"}
            </label>
            <select
              value={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: parseInt(e.target.value) })}
              className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
            >
              <option value={1}>{language === "tr" ? "Aktif" : "Active"}</option>
              <option value={0}>{language === "tr" ? "Pasif" : "Inactive"}</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Sayfa Adı (Türkçe)" : "Page Name (Turkish)"}
            </label>
            <input
              type="text"
              value={formData.nameTr}
              onChange={(e) => setFormData({ ...formData, nameTr: e.target.value })}
              className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Sayfa Adı (İngilizce)" : "Page Name (English)"}
            </label>
            <input
              type="text"
              value={formData.nameEn}
              onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
              className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              required
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveLanguage("tr")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeLanguage === "tr"
                  ? "bg-warm-500 text-white"
                  : "border border-warm-500 text-warm-600 hover:bg-warm-100"
              }`}
            >
              Türkçe
            </button>
            <button
              type="button"
              onClick={() => setActiveLanguage("en")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeLanguage === "en"
                  ? "bg-warm-500 text-white"
                  : "border border-warm-500 text-warm-600 hover:bg-warm-100"
              }`}
            >
              English
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => addBlock('hero')}
              className="rounded-full border border-warm-500 px-4 py-2 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
            >
              <Plus size={14} className="inline mr-1" />
              Hero
            </button>
            <button
              type="button"
              onClick={() => addBlock('text')}
              className="rounded-full border border-warm-500 px-4 py-2 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
            >
              <Plus size={14} className="inline mr-1" />
              {language === "tr" ? "Metin" : "Text"}
            </button>
            <button
              type="button"
              onClick={() => addBlock('image')}
              className="rounded-full border border-warm-500 px-4 py-2 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
            >
              <Plus size={14} className="inline mr-1" />
              {language === "tr" ? "Görsel" : "Image"}
            </button>
            <button
              type="button"
              onClick={() => addBlock('products')}
              className="rounded-full border border-warm-500 px-4 py-2 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
            >
              <Plus size={14} className="inline mr-1" />
              {language === "tr" ? "Ürünler" : "Products"}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {currentBlocks.map((block, index) => (
            <BlockEditor
              key={block.id}
              block={block}
              index={index}
              totalBlocks={currentBlocks.length}
              onUpdate={(data) => updateBlock(block.id, data)}
              onDelete={() => deleteBlock(block.id)}
              onMove={(direction) => moveBlock(block.id, direction)}
            />
          ))}

          {currentBlocks.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-brand-tan p-12 text-center">
              <p className="text-brand-brown/60">
                {language === "tr" ? "Blok eklemek için yukarıdaki butonları kullanın" : "Use the buttons above to add blocks"}
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
