import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Upload, Trash2, Copy, Check } from "lucide-react";
import api from "../../lib/api";

interface MediaFile {
  id: number;
  filename: string;
  originalName: string;
  path: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export default function MediaLibrary() {
  const { language } = useLanguage();
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const response = await api.get("/api/media");
      setFiles(response.data);
    } catch (error) {
      console.error("Failed to load media:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploading(true);

    try {
      const formData = new FormData();
      Array.from(selectedFiles).forEach((file) => {
        formData.append("files", file);
      });

      await api.post("/api/media/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await loadFiles();
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to upload files");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(language === "tr" ? "Bu dosyayı silmek istediğinizden emin misiniz?" : "Are you sure you want to delete this file?")) {
      return;
    }

    try {
      await api.delete(`/api/media/${id}`);
      await loadFiles();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to delete file");
    }
  };

  const copyUrl = (id: number, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(id);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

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
          {language === "tr" ? "Medya Kütüphanesi" : "Media Library"}
        </h2>
        <label className="flex cursor-pointer items-center gap-2 rounded-full bg-warm-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-warm-600">
          <Upload size={16} />
          {uploading ? (language === "tr" ? "Yükleniyor..." : "Uploading...") : (language === "tr" ? "Dosya Yükle" : "Upload Files")}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="group relative overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="aspect-square overflow-hidden bg-brand-beige">
              {file.mimeType.startsWith("image/") ? (
                <img
                  src={file.url}
                  alt={file.originalName}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-brand-brown/60">{file.mimeType}</p>
                </div>
              )}
            </div>

            <div className="p-4">
              <p className="truncate text-sm font-medium text-brand-brown" title={file.originalName}>
                {file.originalName}
              </p>
              <p className="mt-1 text-xs text-brand-brown/60">
                {formatFileSize(file.size)}
              </p>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => copyUrl(file.id, file.url)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-warm-500 px-3 py-2 text-xs font-medium text-warm-600 transition hover:bg-warm-100"
                >
                  {copiedUrl === file.id ? (
                    <>
                      <Check size={12} />
                      {language === "tr" ? "Kopyalandı" : "Copied"}
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      {language === "tr" ? "URL Kopyala" : "Copy URL"}
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleDelete(file.id)}
                  className="rounded-full border border-red-500 p-2 text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {files.length === 0 && (
        <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
          <Upload size={48} className="mx-auto mb-4 text-brand-brown/40" />
          <p className="text-brand-brown/60">
            {language === "tr" ? "Henüz dosya yüklenmemiş" : "No files uploaded yet"}
          </p>
          <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-warm-500 px-6 py-3 text-sm font-medium text-warm-600 transition hover:bg-warm-100">
            {language === "tr" ? "İlk Dosyayı Yükle" : "Upload First File"}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      )}
    </div>
  );
}
