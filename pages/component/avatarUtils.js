const STORAGE_KEY = "userAvatarUrl";
const STORAGE_SEED_KEY = "userAvatarSeed";

export const AVATAR_STYLES = [
  { id: "avataaars", label: "Character" },
  { id: "bottts", label: "Robot" },
  { id: "fun-emoji", label: "Emoji" },
  { id: "lorelei", label: "Portrait" },
  { id: "identicon", label: "Geometric" },
];

export function isValidImageUrl(url) {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildGeneratedAvatarUrl(seed, style = "avataaars") {
  const safeSeed = encodeURIComponent(seed || "traveler");
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${safeSeed}`;
}

export function getStoredAvatarUrl() {
  return localStorage.getItem(STORAGE_KEY) || "";
}

export function getStoredAvatarSeed() {
  return localStorage.getItem(STORAGE_SEED_KEY) || "";
}

export function saveCustomAvatarUrl(url) {
  localStorage.setItem(STORAGE_KEY, url.trim());
  localStorage.removeItem(STORAGE_SEED_KEY);
}

export function saveGeneratedAvatar(seed, style = "avataaars") {
  localStorage.setItem(STORAGE_SEED_KEY, seed);
  localStorage.setItem(STORAGE_KEY, buildGeneratedAvatarUrl(seed, style));
}

export function clearStoredAvatar() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STORAGE_SEED_KEY);
}

export function resolveAvatarUrl({ customUrl, seed, style = "avataaars" } = {}) {
  if (customUrl && isValidImageUrl(customUrl)) return customUrl.trim();
  const stored = getStoredAvatarUrl();
  if (stored && isValidImageUrl(stored)) return stored;
  const storedSeed = seed || getStoredAvatarSeed() || `guest-${Math.floor(Math.random() * 10000)}`;
  return buildGeneratedAvatarUrl(storedSeed, style);
}
