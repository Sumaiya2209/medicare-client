export const getSafeImageSrc = (src) => {
  if (!src || typeof src !== "string") return "/default-avatar.png";
  const trimmed = src.trim();
  if (!trimmed) return "/default-avatar.png";
  if (trimmed === "adasd") return "/default-avatar.png";
  if (trimmed.startsWith("/") || /^https?:\/\//i.test(trimmed)) return trimmed;
  return "/default-avatar.png";
};

export default getSafeImageSrc;
