import { useState, useEffect } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import api from "../../../lib/api";
import PageEditor from "./PageEditor";

interface SitePage {
  id: number;
  slug: string;
  nameTr: string;
  nameEn: string;
  contentTr: any;
  contentEn: any;
  isActive: number;
  isSystem: number;
  createdAt: string;
  updatedAt: string;
}

export default function PageManager() {
  const { language } = useLanguage();
  const [pages, setPages] = useState<SitePage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPage, setEditingPage] = useState<SitePage | null>(null);
  const [creatingNew, setCreatingNew] = useState(false);

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      const response = await api.get("/api/pages");
      setPages(response.data);
    } catch (error) {
      console.error("Failed to load pages:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(language === "tr" ? "Bu sayfayı silmek istediğinizden emin misiniz?" : "Are you sure you want to delete this page?")) {
      return;
    }

    try {
      await api.delete(`/api/pages/${id}`);
      await loadPages();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to delete page");
    }
  };

  const handleToggleActive = async (id: number) => {
    try {
      await api.post(`/api/pages/${id}/toggle`);
      await loadPages();
    } catch (error) {
      console.error("Failed to toggle page:", error);
    }
  };

  const handleSave = async () => {
    setEditingPage(null);
    setCreatingNew(false);
    await loadPages();
  };

  if (editingPage || creatingNew) {
    return (
      <PageEditor
        page={editingPage}
        onSave={handleSave}
        onCancel={() => {
          setEditingPage(null);
          setCreatingNew(false);
        }}
      />
    );
  }

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-brand-brown">{language === "tr" ? "Yükleniyor..." : "Loading..."}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif font-light text-brand-brown">
          {language === "tr" ? "Sayfa Yönetimi" : "Page Management"}
        </h2>
        <button
          onClick={() => setCreatingNew(true)}
          className="flex items-center gap-2 rounded-full bg-warm-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-warm-600"
        >
          <Plus size={16} />
          {language === "tr" ? "Yeni Sayfa" : "New Page"}
        </button>
      </div>

      <div className="grid gap-4">
        {pages.map((page) => (
          <div
            key={page.id}
            className="flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-medium text-brand-brown">
                  {language === "tr" ? page.nameTr : page.nameEn}
                </h3>
                {page.isSystem === 1 && (
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {language === "tr" ? "Sistem" : "System"}
                  </span>
                )}
                {page.isActive === 0 && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {language === "tr" ? "Pasif" : "Inactive"}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-brand-brown/60">/{page.slug}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleActive(page.id)}
                className="rounded-full border border-warm-500 p-2 text-warm-600 transition hover:bg-warm-100"
                title={page.isActive ? (language === "tr" ? "Pasif Yap" : "Deactivate") : (language === "tr" ? "Aktif Yap" : "Activate")}
              >
                {page.isActive ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
              <button
                onClick={() => setEditingPage(page)}
                className="rounded-full border border-warm-500 p-2 text-warm-600 transition hover:bg-warm-100"
              >
                <Edit size={16} />
              </button>
              {page.isSystem === 0 && (
                <button
                  onClick={() => handleDelete(page.id)}
                  className="rounded-full border border-red-500 p-2 text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
          <p className="text-brand-brown/60">
            {language === "tr" ? "Henüz sayfa eklenmemiş" : "No pages yet"}
          </p>
        </div>
      )}
    </div>
  );
}
