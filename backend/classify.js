export function classifyArticle(item) {
  const text = (item.title + " " + (item.contentSnippet || "")).toLowerCase();

  if (text.includes("climate") || text.includes("solar") || text.includes("renewable"))
    return "climate";
  if (text.includes("justice") || text.includes("equity"))
    return "social-justice";
  if (text.includes("education") || text.includes("school"))
    return "education";
  if (text.includes("art") || text.includes("music") || text.includes("theatre"))
    return "arts";
  if (text.includes("health") || text.includes("medicine") || text.includes("vaccine"))
    return "medicine";
  if (text.includes("nutrition") || text.includes("diet") || text.includes("food"))
    return "nutrition";
  if (text.includes("fitness") || text.includes("exercise"))
    return "fitness";
  if (text.includes("sexuality") || text.includes("gender") || text.includes("consent"))
    return "sexuality";

  // Default: mark as social change
  return "social-change";
}
