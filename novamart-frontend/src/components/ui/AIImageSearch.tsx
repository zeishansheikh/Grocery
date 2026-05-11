"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface AIResult {
  productName: string;
  category: string;
  available: boolean;
  confidence: string;
  message: string;
  suggestions: string[];
  searchQuery: string;
}

export default function AIImageSearch({ onClose }: { onClose: () => void }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState("image/jpeg");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const processFile = (file: File) => {
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
      setResult(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) processFile(file);
  }, []);

  const analyzeImage = async () => {
    if (!preview) return;
    setLoading(true);
    setError(null);
    try {
      const base64 = preview.split(",")[1];
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64, mimeType }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (result?.searchQuery) {
      router.push(`/products?q=${encodeURIComponent(result.searchQuery)}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-[#FFFDF8] rounded-[24px] shadow-level-2 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-outline-variant">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fedb99] flex items-center justify-center">
              <span className="material-symbols-outlined text-[#785f29]">auto_awesome</span>
            </div>
            <div>
              <h2 className="text-[18px] font-heading font-bold text-text-primary">AI Visual Search</h2>
              <p className="text-[12px] font-body text-text-secondary">Upload an image to find products</p>
            </div>
          </div>
          <button onClick={onClose} className="text-text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-[#F7F3EB]">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Upload Zone */}
          {!preview ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-[20px] p-10 text-center cursor-pointer transition-all ${
                dragging ? "border-primary bg-[#F7F3EB]" : "border-outline-variant hover:border-primary hover:bg-[#FAFAF5]"
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-[#F7F3EB] flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-[32px]">photo_camera</span>
              </div>
              <p className="text-[16px] font-body font-semibold text-text-primary mb-1">
                Drop image here or click to upload
              </p>
              <p className="text-[13px] font-body text-text-secondary">
                Supports JPG, PNG, WEBP
              </p>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Preview */}
              <div className="relative rounded-[20px] overflow-hidden bg-[#F7F3EB] aspect-video">
                <Image src={preview} alt="Uploaded" fill className="object-contain" />
                <button
                  onClick={() => { setPreview(null); setResult(null); setError(null); }}
                  className="absolute top-3 right-3 bg-white/90 text-text-secondary hover:text-primary rounded-full p-1.5 shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>

              {/* Analyze Button */}
              {!result && !loading && (
                <button
                  onClick={analyzeImage}
                  className="w-full bg-primary text-white py-4 rounded-[16px] font-heading font-semibold text-[15px] flex items-center justify-center gap-2 hover:bg-[#6b7a3d] transition-colors"
                >
                  <span className="material-symbols-outlined">auto_awesome</span>
                  Analyze with AI
                </button>
              )}

              {/* Loading */}
              {loading && (
                <div className="text-center py-6">
                  <div className="w-12 h-12 rounded-full border-4 border-[#fedb99] border-t-primary animate-spin mx-auto mb-3" />
                  <p className="text-[14px] font-body text-text-secondary">AI is analyzing your image...</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="bg-[#ffdad6] text-[#93000a] rounded-xl p-4 text-[14px] font-body flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Result */}
              {result && (
                <div className="space-y-4">
                  {/* Availability Banner */}
                  <div className={`rounded-[16px] p-5 flex items-start gap-4 ${result.available ? "bg-[#d9eaa1]" : "bg-[#ffdad6]"}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${result.available ? "bg-[#6b7a3d]" : "bg-[#ba1a1a]"}`}>
                      <span className="material-symbols-outlined text-white text-[22px]">
                        {result.available ? "check_circle" : "cancel"}
                      </span>
                    </div>
                    <div>
                      <p className={`text-[16px] font-heading font-bold ${result.available ? "text-[#1e2c00]" : "text-[#93000a]"}`}>
                        {result.available ? "✨ Available at Novamart!" : "Not Currently Available"}
                      </p>
                      <p className={`text-[13px] font-body mt-1 ${result.available ? "text-[#3a4c10]" : "text-[#93000a]"}`}>
                        {result.message}
                      </p>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="bg-[#F7F3EB] rounded-[16px] p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[12px] font-body font-bold tracking-widest text-text-secondary uppercase">Detected Item</span>
                      <span className={`text-[11px] font-body font-bold px-2 py-0.5 rounded-full ${
                        result.confidence === "High" ? "bg-[#d9eaa1] text-[#3a4c10]" :
                        result.confidence === "Medium" ? "bg-[#fedb99] text-[#5a430f]" :
                        "bg-[#e9e2d2] text-text-secondary"
                      }`}>
                        {result.confidence} Confidence
                      </span>
                    </div>
                    <p className="text-[17px] font-heading font-semibold text-text-primary">{result.productName}</p>
                    <p className="text-[13px] font-body text-text-secondary">{result.category}</p>
                  </div>

                  {/* Suggestions */}
                  {result.suggestions?.length > 0 && (
                    <div>
                      <p className="text-[12px] font-body font-bold tracking-widest text-text-secondary uppercase mb-2">You might also like</p>
                      <div className="flex flex-wrap gap-2">
                        {result.suggestions.map((s, i) => (
                          <span key={i} className="px-3 py-1.5 bg-[#EDE6D6] text-text-primary text-[13px] font-body font-semibold rounded-full">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Search Button */}
                  <button
                    onClick={handleSearch}
                    className="w-full bg-primary text-white py-4 rounded-[16px] font-heading font-semibold text-[15px] flex items-center justify-center gap-2 hover:bg-[#6b7a3d] transition-colors"
                  >
                    <span className="material-symbols-outlined">search</span>
                    Search "{result.searchQuery}" in Novamart
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
