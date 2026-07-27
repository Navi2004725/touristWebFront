import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { HiRefresh } from "react-icons/hi";
import { FaLink, FaMagic } from "react-icons/fa";
import Button from "./ui/Button";
import {
  AVATAR_STYLES,
  buildGeneratedAvatarUrl,
  getStoredAvatarUrl,
  isValidImageUrl,
  resolveAvatarUrl,
  saveCustomAvatarUrl,
  saveGeneratedAvatar,
} from "./avatarUtils";

function AvatarImage({ src, alt, className, onError }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`bg-brand-100 text-brand-700 flex items-center justify-center font-semibold text-sm ${className}`}>
        ?
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        setFailed(true);
        onError?.();
      }}
    />
  );
}

export default function UserAvatar({ size = "md", editable = true, className = "" }) {
  const [avatarUrl, setAvatarUrl] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("avataaars");
  const [seed, setSeed] = useState("");
  const pickerRef = useRef(null);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-9 h-9",
    lg: "w-12 h-12",
  };

  useEffect(() => {
    const stored = getStoredAvatarUrl();
    if (stored) {
      setAvatarUrl(stored);
      if (!stored.includes("api.dicebear.com")) setUrlInput(stored);
    } else {
      const newSeed = `traveler-${Date.now()}`;
      const generated = buildGeneratedAvatarUrl(newSeed, "avataaars");
      saveGeneratedAvatar(newSeed, "avataaars");
      setAvatarUrl(generated);
      setSeed(newSeed);
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    }
    if (pickerOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [pickerOpen]);

  function openPicker() {
    if (!editable) return;
    setPreviewUrl(avatarUrl);
    setPickerOpen(true);
  }

  function applyCustomUrl() {
    const trimmed = urlInput.trim();
    if (!isValidImageUrl(trimmed)) {
      toast.error("Enter a valid http or https image URL");
      return;
    }
    saveCustomAvatarUrl(trimmed);
    setAvatarUrl(trimmed);
    setPreviewUrl(trimmed);
    toast.success("Avatar updated");
    setPickerOpen(false);
  }

  function applyGenerated(newSeed, style = selectedStyle) {
    const finalSeed = newSeed || seed || `traveler-${Date.now()}`;
    const url = buildGeneratedAvatarUrl(finalSeed, style);
    saveGeneratedAvatar(finalSeed, style);
    setSeed(finalSeed);
    setSelectedStyle(style);
    setAvatarUrl(url);
    setPreviewUrl(url);
    setUrlInput("");
    toast.success("Avatar generated");
  }

  function handleRandomGenerate() {
    const newSeed = `user-${Math.random().toString(36).slice(2, 10)}`;
    applyGenerated(newSeed, selectedStyle);
  }

  function handleStyleChange(style) {
    setSelectedStyle(style);
    const newSeed = seed || `traveler-${Date.now()}`;
    setSeed(newSeed);
    setPreviewUrl(buildGeneratedAvatarUrl(newSeed, style));
  }

  function handleUrlPreview() {
    const trimmed = urlInput.trim();
    if (isValidImageUrl(trimmed)) setPreviewUrl(trimmed);
    else toast.error("Enter a valid image URL");
  }

  return (
    <div className={`relative ${className}`} ref={pickerRef}>
      <button
        type="button"
        onClick={openPicker}
        className={`${sizeClasses[size]} rounded-full overflow-hidden border-2 border-brand-200 shrink-0 ${editable ? "cursor-pointer hover:border-brand-400 hover:ring-2 hover:ring-brand-200 transition-all" : "cursor-default"}`}
        title={editable ? "Change avatar" : "Profile avatar"}
        aria-label={editable ? "Change avatar" : "Profile avatar"}>
        <AvatarImage
          src={avatarUrl || resolveAvatarUrl()}
          alt="User avatar"
          className="w-full h-full object-cover"
          onError={() => {
            const fallback = buildGeneratedAvatarUrl(`fallback-${Date.now()}`, "avataaars");
            setAvatarUrl(fallback);
          }}
        />
      </button>

      {editable && pickerOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 p-4">
          <p className="text-sm font-semibold text-slate-900 mb-3">Choose your avatar</p>

          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-200 shadow-sm">
              <AvatarImage src={previewUrl || avatarUrl} alt="Preview" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Custom URL */}
          <div className="space-y-2 mb-4">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <FaLink size={10} /> Image URL from any site
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
              <button type="button" onClick={handleUrlPreview} className="px-2.5 py-2 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer">
                Preview
              </button>
            </div>
            <Button variant="primary" size="sm" className="w-full" onClick={applyCustomUrl}>
              Use this URL
            </Button>
          </div>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
            <div className="relative flex justify-center"><span className="px-2 bg-white text-xs text-slate-400">or generate</span></div>
          </div>

          {/* Generated avatars */}
          <div className="space-y-3">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <FaMagic size={10} /> Generated style
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVATAR_STYLES.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleStyleChange(id)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-colors cursor-pointer ${selectedStyle === id ? "bg-brand-50 border-brand-300 text-brand-700 font-medium" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                  {label}
                </button>
              ))}
            </div>
            <Button variant="secondary" size="sm" className="w-full" onClick={handleRandomGenerate}>
              <HiRefresh /> Random Avatar
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => {
                applyGenerated(seed || `traveler-${Date.now()}`, selectedStyle);
                setPickerOpen(false);
              }}>
              Use Generated Avatar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
