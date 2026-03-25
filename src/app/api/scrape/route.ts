import * as cheerio from "cheerio";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return Response.json({ error: "URL is required" }, { status: 400 });
    }

    // Validate URL
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      return Response.json({ error: "Invalid URL provided" }, { status: 400 });
    }

    const response = await fetch(parsedUrl.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return Response.json(
        { error: `Failed to fetch URL: ${response.status}` },
        { status: 502 }
      );
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove non-content elements
    $(
      "script, style, nav, header, footer, aside, iframe, noscript, .ad, .ads, .advertisement, .sidebar, .menu, .nav, .navigation, .cookie, .popup, .modal, [role='navigation'], [role='banner'], [role='complementary']"
    ).remove();

    // Try to get the main article content
    let content = "";
    const title = $("title").text().trim() || $("h1").first().text().trim();

    // Try common article selectors
    const articleSelectors = [
      "article",
      '[role="main"]',
      "main",
      ".post-content",
      ".article-content",
      ".entry-content",
      ".content",
      "#content",
      ".post",
      ".article",
    ];

    for (const selector of articleSelectors) {
      const el = $(selector);
      if (el.length && el.text().trim().length > 200) {
        content = el.text().trim();
        break;
      }
    }

    // Fallback to body
    if (!content) {
      content = $("body").text().trim();
    }

    // Clean up whitespace
    content = content
      .replace(/\s+/g, " ")
      .replace(/\n\s*\n/g, "\n\n")
      .trim();

    // Truncate to ~8000 chars to keep within token limits
    if (content.length > 8000) {
      content = content.slice(0, 8000) + "...";
    }

    return Response.json({ title, content });
  } catch (error) {
    console.error("Scrape error:", error);
    return Response.json(
      { error: "Failed to scrape the URL. Please try pasting the content directly." },
      { status: 500 }
    );
  }
}
