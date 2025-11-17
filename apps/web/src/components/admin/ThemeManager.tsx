import { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Plus, Edit, Trash2, Check } from "lucide-react";
import { SketchPicker } from "react-color";
import api from "../../lib/api";

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  textSecondary: string;
  border: string;
}

interface Theme {
  id: number;
  name: string;
  colors: ThemeColors;
  isActive: number;
  createdAt: string;
  updatedAt: string;
}

export default function ThemeManager() {
  const { language } = useLanguage();
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Theme | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState<{ name: string; colors: ThemeColors }>({
    name: "",
    colors: {
      primary: "#8B7355",
      secondary: "#D4C5B9",
      accent: "#A0826D",
      background: "#FDFCFB",
      text: "#4A4A4A",
      textSecondary: "#8B7355",
      border: "#E8DFD8",
    },
  });
  const [activeColorPicker, setActiveColorPicker] = useState<keyof ThemeColors | null>(null);

  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    try {
      const response = await api.get("/api/themes");
      setThemes(response.data);
    } catch (error) {
      console.error("Failed to load themes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editing) {
        await api.put(`/api/themes/${editing.id}`, formData);
      } else {
        await api.post("/api/themes", formData);
      }
      
      setEditing(null);
      setCreating(false);
      setFormData({
        name: "",
        colors: {
          primary: "#8B7355",
          secondary: "#D4C5B9",
          accent: "#A0826D",
          background: "#FDFCFB",
          text: "#4A4A4A",
          textSecondary: "#8B7355",
          border: "#E8DFD8",
        },
      });
      await loadThemes();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to save theme");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(language === "tr" ? "Bu temayı silmek istediğinizden emin misiniz?" : "Are you sure you want to delete this theme?")) {
      return;
    }

    try {
      await api.delete(`/api/themes/${id}`);
      await loadThemes();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to delete theme");
    }
  };

  const handleActivate = async (id: number) => {
    try {
      await api.post(`/api/themes/${id}/activate`);
      await loadThemes();
    } catch (error) {
      console.error("Failed to activate theme:", error);
    }
  };

  const startEdit = (theme: Theme) => {
    setEditing(theme);
    setFormData({ name: theme.name, colors: theme.colors });
    setCreating(false);
  };

  const startCreate = () => {
    setCreating(true);
    setEditing(null);
    setFormData({
      name: "",
      colors: {
        primary: "#8B7355",
        secondary: "#D4C5B9",
        accent: "#A0826D",
        background: "#FDFCFB",
        text: "#4A4A4A",
        textSecondary: "#8B7355",
        border: "#E8DFD8",
      },
    });
  };

  const cancelEdit = () => {
    setEditing(null);
    setCreating(false);
    setActiveColorPicker(null);
  };

  const updateColor = (colorKey: keyof ThemeColors, color: string) => {
    setFormData({
      ...formData,
      colors: {
        ...formData.colors,
        [colorKey]: color,
      },
    });
  };

  const getColorLabel = (key: keyof ThemeColors) => {
    const labels = {
      primary: language === "tr" ? "Ana Renk" : "Primary",
      secondary: language === "tr" ? "İkincil Renk" : "Secondary",
      accent: language === "tr" ? "Vurgu Rengi" : "Accent",
      background: language === "tr" ? "Arka Plan" : "Background",
      text: language === "tr" ? "Metin Rengi" : "Text",
      textSecondary: language === "tr" ? "İkincil Metin" : "Text Secondary",
      border: language === "tr" ? "Kenarlık" : "Border",
    };
    return labels[key];
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-brand-brown">{language === "tr" ? "Yükleniyor..." : "Loading..."}</p>
      </div>
    );
  }

  if (creating || editing) {
    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-light text-brand-brown">
            {editing ? (language === "tr" ? "Tema Düzenle" : "Edit Theme") : (language === "tr" ? "Yeni Tema" : "New Theme")}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-full border border-warm-500 px-6 py-3 text-sm font-medium text-warm-600 transition hover:bg-warm-100"
            >
              {language === "tr" ? "İptal" : "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-full bg-warm-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-warm-600"
            >
              {language === "tr" ? "Kaydet" : "Save"}
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="mb-6">
            <label className="text-xs font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Tema Adı" : "Theme Name"}
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-2 w-full rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
              required
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(formData.colors) as Array<keyof ThemeColors>).map((colorKey) => (
              <div key={colorKey} className="relative">
                <label className="text-xs font-semibold uppercase text-brand-brown/60">
                  {getColorLabel(colorKey)}
                </label>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveColorPicker(activeColorPicker === colorKey ? null : colorKey)}
                    className="h-12 w-16 rounded-2xl border border-brand-tan"
                    style={{ backgroundColor: formData.colors[colorKey] }}
                  />
                  <input
                    type="text"
                    value={formData.colors[colorKey]}
                    onChange={(e) => updateColor(colorKey, e.target.value)}
                    className="flex-1 rounded-2xl border border-brand-tan bg-brand-beige px-4 py-3 text-sm outline-none focus:border-brand-accent"
                  />
                </div>
                {activeColorPicker === colorKey && (
                  <div className="absolute z-10 mt-2">
                    <div
                      className="fixed inset-0"
                      onClick={() => setActiveColorPicker(null)}
                    />
                    <SketchPicker
                      color={formData.colors[colorKey]}
                      onChange={(color) => updateColor(colorKey, color.hex)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-brand-tan p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase text-brand-brown/60">
              {language === "tr" ? "Önizleme" : "Preview"}
            </h3>
            <div
              className="space-y-4 rounded-2xl p-6"
              style={{ backgroundColor: formData.colors.background }}
            >
              <h1
                className="text-3xl font-serif"
                style={{ color: formData.colors.text }}
              >
                {language === "tr" ? "Örnek Başlık" : "Sample Heading"}
              </h1>
              <p style={{ color: formData.colors.textSecondary }}>
                {language === "tr" ? "Bu bir örnek metindir." : "This is sample text."}
              </p>
              <button
                className="rounded-full px-6 py-3 text-sm font-medium text-white"
                style={{ backgroundColor: formData.colors.primary }}
              >
                {language === "tr" ? "Örnek Buton" : "Sample Button"}
              </button>
              <div
                className="rounded-2xl p-4"
                style={{
                  backgroundColor: formData.colors.secondary,
                  borderColor: formData.colors.border,
                  borderWidth: "1px",
                }}
              >
                <p style={{ color: formData.colors.text }}>
                  {language === "tr" ? "Kart örneği" : "Card example"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif font-light text-brand-brown">
          {language === "tr" ? "Tema Yönetimi" : "Theme Management"}
        </h2>
        <button
          onClick={startCreate}
          className="flex items-center gap-2 rounded-full bg-warm-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-warm-600"
        >
          <Plus size={16} />
          {language === "tr" ? "Yeni Tema" : "New Theme"}
        </button>
      </div>

      <div className="grid gap-4">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className="flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-medium text-brand-brown">{theme.name}</h3>
                {theme.isActive === 1 && (
                  <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    <Check size={12} />
                    {language === "tr" ? "Aktif" : "Active"}
                  </span>
                )}
              </div>
              <div className="mt-3 flex gap-2">
                {(Object.entries(theme.colors) as Array<[keyof ThemeColors, string]>).map(([key, color]) => (
                  <div
                    key={key}
                    className="h-8 w-8 rounded-full border border-brand-tan"
                    style={{ backgroundColor: color }}
                    title={getColorLabel(key)}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {theme.isActive === 0 && (
                <button
                  onClick={() => handleActivate(theme.id)}
                  className="rounded-full border border-green-500 px-4 py-2 text-sm font-medium text-green-600 transition hover:bg-green-100"
                >
                  {language === "tr" ? "Aktif Yap" : "Activate"}
                </button>
              )}
              <button
                onClick={() => startEdit(theme)}
                className="rounded-full border border-warm-500 p-2 text-warm-600 transition hover:bg-warm-100"
              >
                <Edit size={16} />
              </button>
              {theme.isActive === 0 && (
                <button
                  onClick={() => handleDelete(theme.id)}
                  className="rounded-full border border-red-500 p-2 text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {themes.length === 0 && (
        <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
          <p className="text-brand-brown/60">
            {language === "tr" ? "Henüz tema eklenmemiş" : "No themes yet"}
          </p>
        </div>
      )}
    </div>
  );
}
