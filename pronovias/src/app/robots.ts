import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Answer engines (ChatGPT, Perplexity, Claude, Gemini, Apple): welcome,
      // so they can read and cite the boutique's hours, services and FAQ.
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-SearchBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: ["/admin", "/sms-reply", "/api/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/sms-reply", "/api/"],
      },
    ],
    sitemap: "https://mayllerbridal.com/sitemap.xml",
  }
}
