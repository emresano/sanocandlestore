import { useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { ChevronUp, ChevronDown, Trash2 } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface PageBlock {
  id: string;
  type: 'hero' | 'text' | 'image' | 'products' | 'collections' | 'custom';
  data: any;
}

interface Props {
  block: PageBlock;
  index: number;
  totalBlocks: number;
  onUpdate: (data: any) => void;
  onDelete: () => void;
  onMove: (direction: 'up' | 'down') => void;
}

export default function BlockEditor({ block, index, totalBlocks, onUpdate, onDelete, onMove }: Props) {
  const { language } = useLanguage();
  const [expanded, setExpanded] = useState(true);

  const renderBlockEditor = () => {
    switch (block.type) {
      case 'hero':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Başlık" : "Title"}
              </label>
              <input
                type="text"
                value={block.data.title || ""}
                onChange={(e) => onUpdate({ ...block.data, title: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Alt Başlık" : "Subtitle"}
              </label>
              <input
                type="text"
                value={block.data.subtitle || ""}
                onChange={(e) => onUpdate({ ...block.data, subtitle: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {language === "tr" ? "Arka Plan Görseli (URL)" : "Background Image (URL)"}
                </label>
                <input
                  type="text"
                  value={block.data.backgroundImage || ""}
                  onChange={(e) => onUpdate({ ...block.data, backgroundImage: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                  placeholder="/images/hero.jpg"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {language === "tr" ? "Arka Plan Rengi" : "Background Color"}
                </label>
                <input
                  type="color"
                  value={block.data.backgroundColor || "#FDFCFB"}
                  onChange={(e) => onUpdate({ ...block.data, backgroundColor: e.target.value })}
                  className="mt-2 h-12 w-full rounded-2xl border border-brand-tan"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {language === "tr" ? "Metin Rengi" : "Text Color"}
                </label>
                <input
                  type="color"
                  value={block.data.textColor || "#8B7355"}
                  onChange={(e) => onUpdate({ ...block.data, textColor: e.target.value })}
                  className="mt-2 h-12 w-full rounded-2xl border border-brand-tan"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {language === "tr" ? "Buton Metni" : "Button Text"}
                </label>
                <input
                  type="text"
                  value={block.data.buttonText || ""}
                  onChange={(e) => onUpdate({ ...block.data, buttonText: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Buton Linki" : "Button Link"}
              </label>
              <input
                type="text"
                value={block.data.buttonLink || ""}
                onChange={(e) => onUpdate({ ...block.data, buttonLink: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                placeholder="/shop"
              />
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "İçerik" : "Content"}
              </label>
              <div className="mt-2">
                <ReactQuill
                  theme="snow"
                  value={block.data.content || ""}
                  onChange={(content) => onUpdate({ ...block.data, content })}
                  modules={{
                    toolbar: [
                      [{ 'header': [1, 2, 3, false] }],
                      ['bold', 'italic', 'underline'],
                      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                      ['link'],
                      ['clean']
                    ],
                  }}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Hizalama" : "Alignment"}
              </label>
              <select
                value={block.data.alignment || "left"}
                onChange={(e) => onUpdate({ ...block.data, alignment: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              >
                <option value="left">{language === "tr" ? "Sol" : "Left"}</option>
                <option value="center">{language === "tr" ? "Orta" : "Center"}</option>
                <option value="right">{language === "tr" ? "Sağ" : "Right"}</option>
              </select>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Görsel URL" : "Image URL"}
              </label>
              <input
                type="text"
                value={block.data.url || ""}
                onChange={(e) => onUpdate({ ...block.data, url: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                placeholder="/images/about.jpg"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Alt Metin" : "Alt Text"}
              </label>
              <input
                type="text"
                value={block.data.alt || ""}
                onChange={(e) => onUpdate({ ...block.data, alt: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Açıklama" : "Caption"}
              </label>
              <input
                type="text"
                value={block.data.caption || ""}
                onChange={(e) => onUpdate({ ...block.data, caption: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Başlık (Opsiyonel)" : "Title (Optional)"}
              </label>
              <input
                type="text"
                value={block.data.title || ""}
                onChange={(e) => onUpdate({ ...block.data, title: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={block.data.featured || false}
                  onChange={(e) => onUpdate({ ...block.data, featured: e.target.checked })}
                  className="rounded border-brand-tan"
                />
                <span className="text-sm text-brand-brown">
                  {language === "tr" ? "Sadece Öne Çıkanlar" : "Featured Only"}
                </span>
              </label>

              <div className="flex-1">
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {language === "tr" ? "Limit" : "Limit"}
                </label>
                <input
                  type="number"
                  value={block.data.limit || 6}
                  onChange={(e) => onUpdate({ ...block.data, limit: parseInt(e.target.value) })}
                  className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                  min="1"
                  max="50"
                />
              </div>
            </div>
          </div>
        );

      case 'collections':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-brand-brown/60">
                {language === "tr" ? "Başlık (Opsiyonel)" : "Title (Optional)"}
              </label>
              <input
                type="text"
                value={block.data.title || ""}
                onChange={(e) => onUpdate({ ...block.data, title: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getBlockTypeLabel = () => {
    switch (block.type) {
      case 'hero':
        return 'Hero';
      case 'text':
        return language === "tr" ? "Metin" : "Text";
      case 'image':
        return language === "tr" ? "Görsel" : "Image";
      case 'products':
        return language === "tr" ? "Ürünler" : "Products";
      case 'collections':
        return language === "tr" ? "Koleksiyonlar" : "Collections";
      default:
        return block.type;
    }
  };

  return (
    <div className="rounded-2xl border border-brand-tan bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-sm font-medium text-brand-brown"
          >
            {getBlockTypeLabel()}
          </button>
          <span className="text-xs text-brand-brown/40">#{index + 1}</span>
        </div>

        <div className="flex items-center gap-2">
          {index > 0 && (
            <button
              type="button"
              onClick={() => onMove('up')}
              className="rounded-full p-1 text-brand-brown/60 transition hover:bg-brand-beige"
            >
              <ChevronUp size={16} />
            </button>
          )}
          {index < totalBlocks - 1 && (
            <button
              type="button"
              onClick={() => onMove('down')}
              className="rounded-full p-1 text-brand-brown/60 transition hover:bg-brand-beige"
            >
              <ChevronDown size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={onDelete}
            className="rounded-full p-1 text-red-600 transition hover:bg-red-100"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 border-t border-brand-tan pt-4">
          {renderBlockEditor()}
        </div>
      )}
    </div>
  );
}
