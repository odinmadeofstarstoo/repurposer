import Anthropic from "@anthropic-ai/sdk";

function getAnthropicClient() {
  return new Anthropic();
}

const SYSTEM_PROMPT = `You are an expert social media content strategist and copywriter. Your job is to take source content and repurpose it into multiple platform-optimized formats.

Rules:
- Maintain the core message and key insights from the original content
- Adapt tone, length, and format for each platform's best practices
- Use hooks, storytelling, and engagement tactics appropriate to each platform
- Never fabricate facts or add information not present in the source
- Be concise but impactful
- Use relevant emojis sparingly where appropriate for the platform

You MUST respond with valid JSON matching this exact structure:
{
  "twitter_thread": "A thread of 3-7 tweets separated by \\n\\n---\\n\\n markers. Each tweet must be under 280 characters. Start with a strong hook. End with a call to action.",
  "linkedin_post": "A LinkedIn post of 150-300 words. Start with a bold opening line. Use short paragraphs. Include a question or call to action at the end. Professional but personable tone.",
  "tiktok_caption": "A TikTok/Instagram caption. Start with a hook. Keep it under 150 words. Use relevant hashtags at the end (5-8). Conversational, energetic tone.",
  "newsletter_snippet": "A newsletter-style summary of 100-200 words. Informative, slightly editorial tone. Include a key takeaway. Suitable for email.",
  "reddit_post": "A Reddit post with a compelling title on the first line, followed by \\n\\n, then the body. Informative, authentic tone. No marketing speak. 100-300 words.",
  "key_quotes": "3-5 of the most powerful, shareable quotes or insights from the content, each on its own line separated by \\n\\n. These should work as standalone social media posts or graphics."
}

Respond ONLY with the JSON object. No markdown code fences, no explanation.`;

export async function POST(request: Request) {
  try {
    const { content, url } = await request.json();

    if (!content && !url) {
      return Response.json(
        { error: "Content or URL is required" },
        { status: 400 }
      );
    }

    let sourceContent = content;

    // If URL is provided but no content, scrape it
    if (url && !content) {
      const scrapeResponse = await fetch(
        new URL("/api/scrape", request.url).toString(),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        }
      );

      if (!scrapeResponse.ok) {
        const scrapeError = await scrapeResponse.json();
        return Response.json(
          { error: scrapeError.error || "Failed to scrape URL" },
          { status: 502 }
        );
      }

      const scraped = await scrapeResponse.json();
      sourceContent = `Title: ${scraped.title}\n\nContent: ${scraped.content}`;
    }

    if (!sourceContent || sourceContent.trim().length < 50) {
      return Response.json(
        { error: "Content is too short. Please provide at least 50 characters." },
        { status: 400 }
      );
    }

    const anthropic = getAnthropicClient();
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `Repurpose the following content into multiple social media formats:\n\n---\n\n${sourceContent}`,
        },
      ],
      system: SYSTEM_PROMPT,
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return Response.json(
        { error: "No response generated" },
        { status: 500 }
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(textBlock.text);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        return Response.json(
          { error: "Failed to parse AI response" },
          { status: 500 }
        );
      }
    }

    return Response.json({
      outputs: parsed,
      usage: {
        input_tokens: message.usage.input_tokens,
        output_tokens: message.usage.output_tokens,
      },
    });
  } catch (error) {
    console.error("Repurpose error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return Response.json({ error: message }, { status: 500 });
  }
}
