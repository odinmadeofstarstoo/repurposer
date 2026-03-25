"use client";

import { useState } from "react";
import {
  Loader2,
  LinkIcon,
  FileText,
  Hash,
  Briefcase,
  Video,
  Mail,
  MessageCircle,
  Quote,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CopyButton } from "@/components/copy-button";

interface RepurposeOutputs {
  twitter_thread: string;
  linkedin_post: string;
  tiktok_caption: string;
  newsletter_snippet: string;
  reddit_post: string;
  key_quotes: string;
}

const tabs = [
  { value: "twitter_thread", label: "X/Twitter", icon: Hash },
  { value: "linkedin_post", label: "LinkedIn", icon: Briefcase },
  { value: "tiktok_caption", label: "TikTok/IG", icon: Video },
  { value: "newsletter_snippet", label: "Newsletter", icon: Mail },
  { value: "reddit_post", label: "Reddit", icon: MessageCircle },
  { value: "key_quotes", label: "Quotes", icon: Quote },
];

const FREE_LIMIT = 3;

export default function AppPage() {
  const [inputMode, setInputMode] = useState<"text" | "url">("text");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [outputs, setOutputs] = useState<RepurposeOutputs | null>(null);
  const [usageCount, setUsageCount] = useState(() => {
    if (typeof window !== "undefined") {
      return parseInt(localStorage.getItem("repurposer_usage") || "0", 10);
    }
    return 0;
  });

  async function handleRepurpose() {
    setError("");
    setOutputs(null);

    if (usageCount >= FREE_LIMIT) {
      setError(
        "You've used all 3 free repurposes this month. Upgrade to Pro for unlimited access."
      );
      return;
    }

    const input = inputMode === "url" ? url.trim() : content.trim();
    if (!input) {
      setError(
        inputMode === "url"
          ? "Please enter a URL to repurpose."
          : "Please enter some content to repurpose."
      );
      return;
    }

    setLoading(true);

    try {
      const body: Record<string, string> = {};
      if (inputMode === "url") {
        body.url = input;
      } else {
        body.content = input;
      }

      const res = await fetch("/api/repurpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setOutputs(data.outputs);

      // Update usage
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      if (typeof window !== "undefined") {
        localStorage.setItem("repurposer_usage", String(newCount));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Usage counter */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Repurpose Content</h1>
        <div className="rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2 text-sm">
          <span className="text-gray-400">
            {usageCount} of {FREE_LIMIT} free repurposes used
          </span>
          {usageCount >= FREE_LIMIT && (
            <a
              href="/pricing"
              className="ml-2 text-purple-400 hover:text-purple-300"
            >
              Upgrade
            </a>
          )}
        </div>
      </div>

      {/* Input section */}
      <Card>
        <CardContent>
          {/* Input mode toggle */}
          <div className="mb-4 flex gap-2">
            <button
              type="button"
              onClick={() => setInputMode("text")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                inputMode === "text"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:text-white"
              }`}
            >
              <FileText className="h-4 w-4" />
              Paste Text
            </button>
            <button
              type="button"
              onClick={() => setInputMode("url")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                inputMode === "url"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:text-white"
              }`}
            >
              <LinkIcon className="h-4 w-4" />
              Enter URL
            </button>
          </div>

          {inputMode === "text" ? (
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your blog post, article, transcript, or any content here..."
              rows={8}
              className="w-full resize-y rounded-lg border border-gray-700 bg-gray-800/50 p-4 text-gray-200 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          ) : (
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/blog/your-article"
              className="w-full rounded-lg border border-gray-700 bg-gray-800/50 p-4 text-gray-200 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          )}

          {error && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="mt-4">
            <Button
              onClick={handleRepurpose}
              disabled={loading || usageCount >= FREE_LIMIT}
              size="lg"
              className="w-full sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Repurposing...
                </>
              ) : (
                "Repurpose Content"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loading state */}
      {loading && (
        <Card className="mt-6">
          <CardContent>
            <div className="flex flex-col items-center py-12">
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-gray-700" />
                <div className="absolute inset-0 h-16 w-16 rounded-full border-4 border-transparent border-t-purple-500 animate-spin" />
              </div>
              <p className="mt-4 text-gray-400">
                AI is analyzing your content and generating platform-optimized
                posts...
              </p>
              <p className="mt-1 text-sm text-gray-600">
                This usually takes 5-15 seconds
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Output section */}
      {outputs && !loading && (
        <div className="mt-6">
          <Tabs defaultValue="twitter_thread">
            <TabsList className="flex-wrap">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  <tab.icon className="mr-1.5 h-3.5 w-3.5" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value}>
                <Card>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-white flex items-center gap-2">
                        <tab.icon className="h-4 w-4 text-purple-400" />
                        {tab.label}
                      </h3>
                      <CopyButton
                        text={
                          outputs[tab.value as keyof RepurposeOutputs] || ""
                        }
                      />
                    </div>
                    <div className="whitespace-pre-wrap rounded-lg bg-gray-800/50 p-4 text-sm text-gray-300 leading-relaxed border border-gray-700/50">
                      {outputs[tab.value as keyof RepurposeOutputs]}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}
    </div>
  );
}
